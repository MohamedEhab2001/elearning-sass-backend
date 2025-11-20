import {
  Injectable,
  Logger,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ClientProxy } from '@nestjs/microservices';
import { Inject } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
import {
  CheckoutSession,
  CheckoutSessionDocument,
  CheckoutSessionStatus,
  PaymentProvider,
} from '../schemas/checkout-session.schema';
import { PaymobClientService } from '../webhook/paymob-client.service';
import { StripeClientService } from '../webhook/stripe-client.service';
import { SERVICES } from '@app/messaging';

interface CourseDetails {
  _id: string;
  title: string;
  price: number;
  currency: string;
  instructorId: string;
  tenantId: string;
}

interface UserDetails {
  _id: string;
  email: string;
  firstName?: string;
  lastName?: string;
}

@Injectable()
export class CheckoutService {
  private readonly logger = new Logger(CheckoutService.name);

  constructor(
    @InjectModel(CheckoutSession.name)
    private checkoutSessionModel: Model<CheckoutSessionDocument>,
    private readonly paymobClient: PaymobClientService,
    private readonly stripeClient: StripeClientService,
    @Inject(SERVICES.COURSE_SERVICE) private courseClient: ClientProxy,
    @Inject(SERVICES.AUTH_SERVICE) private authClient: ClientProxy,
  ) {}

  /**
   * Create a checkout session for course purchase
   */
  async createCourseCheckout(
    courseId: string,
    studentId: string,
    provider: PaymentProvider = PaymentProvider.PAYMOB,
    successReturnUrl?: string,
    cancelReturnUrl?: string,
  ): Promise<CheckoutSession> {
    try {
      this.logger.log(
        `Creating checkout session for course ${courseId}, student ${studentId}, provider ${provider}`,
      );

      // Fetch course details from course-service
      const course = await this.getCourseDetails(courseId);

      if (!course) {
        throw new NotFoundException(`Course ${courseId} not found`);
      }

      // Fetch student details from auth-service
      const student = await this.getUserDetails(studentId);

      if (!student) {
        throw new NotFoundException(`Student ${studentId} not found`);
      }

      // Create checkout session in database
      const checkoutSession = await this.checkoutSessionModel.create({
        tenantId: course.tenantId,
        instructorId: course.instructorId,
        studentId,
        courseId,
        provider,
        amount: course.price,
        currency: course.currency || 'EGP',
        status: CheckoutSessionStatus.PENDING,
        successReturnUrl,
        cancelReturnUrl,
        metadata: {
          courseTitle: course.title,
          studentEmail: student.email,
        },
      });

      // Generate payment provider session
      let redirectUrl: string | undefined;
      let providerSessionId: string | undefined;

      if (provider === PaymentProvider.PAYMOB) {
        if (!this.paymobClient.isConfigured()) {
          throw new BadRequestException('Paymob is not configured');
        }

        const result = await this.createPaymobSession(
          checkoutSession,
          course,
          student,
        );
        redirectUrl = result.redirectUrl;
        providerSessionId = result.providerSessionId;
      } else if (provider === PaymentProvider.STRIPE) {
        if (!this.stripeClient.isConfigured()) {
          throw new BadRequestException('Stripe is not configured');
        }

        const result = await this.createStripeSession(
          checkoutSession,
          course,
          student,
        );
        redirectUrl = result.redirectUrl;
        providerSessionId = result.providerSessionId;
      } else {
        throw new BadRequestException(`Unsupported payment provider: ${provider}`);
      }

      // Update checkout session with provider details
      checkoutSession.providerSessionId = providerSessionId;
      checkoutSession.redirectUrl = redirectUrl;
      await checkoutSession.save();

      this.logger.log(`Checkout session created: ${checkoutSession._id}`);

      return checkoutSession;
    } catch (error) {
      this.logger.error('Error creating checkout session', error);
      throw error;
    }
  }

  /**
   * Get checkout session status
   */
  async getCheckoutStatus(sessionId: string): Promise<CheckoutSession> {
    const session = await this.checkoutSessionModel.findById(sessionId).exec();

    if (!session) {
      throw new NotFoundException(`Checkout session ${sessionId} not found`);
    }

    return session;
  }

  /**
   * Create Paymob payment session
   */
  private async createPaymobSession(
    checkoutSession: CheckoutSessionDocument,
    course: CourseDetails,
    student: UserDetails,
  ): Promise<{ redirectUrl: string; providerSessionId: string }> {
    try {
      // Create Paymob order
      const order = await this.paymobClient.createOrder(
        Math.round(course.price * 100), // Convert to cents
        course.currency || 'EGP',
        checkoutSession._id.toString(),
      );

      // Generate payment key
      const paymentToken = await this.paymobClient.generatePaymentKey(
        order.id,
        Math.round(course.price * 100),
        course.currency || 'EGP',
        {
          email: student.email,
          first_name: student.firstName || 'Student',
          last_name: student.lastName || 'User',
        },
      );

      // Get iframe URL
      const redirectUrl = this.paymobClient.getIframeUrl(paymentToken);

      return {
        redirectUrl,
        providerSessionId: order.id.toString(),
      };
    } catch (error) {
      this.logger.error('Error creating Paymob session', error);
      throw new BadRequestException('Failed to create Paymob payment session');
    }
  }

  /**
   * Create Stripe payment session
   * TODO: Implement when Stripe is fully integrated
   */
  private async createStripeSession(
    checkoutSession: CheckoutSessionDocument,
    course: CourseDetails,
    student: UserDetails,
  ): Promise<{ redirectUrl: string; providerSessionId: string }> {
    try {
      const successUrl =
        checkoutSession.successReturnUrl ||
        `${process.env.FRONTEND_URL}/payment/success`;
      const cancelUrl =
        checkoutSession.cancelReturnUrl ||
        `${process.env.FRONTEND_URL}/payment/cancel`;

      const session = await this.stripeClient.createCheckoutSession(
        Math.round(course.price * 100),
        course.currency || 'USD',
        course._id,
        student.email,
        successUrl,
        cancelUrl,
      );

      return {
        redirectUrl: session.url,
        providerSessionId: session.id,
      };
    } catch (error) {
      this.logger.error('Error creating Stripe session', error);
      throw new BadRequestException('Failed to create Stripe payment session');
    }
  }

  /**
   * Fetch course details from course-service
   */
  private async getCourseDetails(courseId: string): Promise<CourseDetails> {
    try {
      return await firstValueFrom(
        this.courseClient.send({ cmd: 'course.get_by_id' }, { courseId }),
      );
    } catch (error) {
      this.logger.error('Error fetching course details', error);
      throw new BadRequestException('Failed to fetch course details');
    }
  }

  /**
   * Fetch user details from auth-service
   */
  private async getUserDetails(userId: string): Promise<UserDetails> {
    try {
      return await firstValueFrom(
        this.authClient.send({ cmd: 'auth.get_user_by_id' }, { userId }),
      );
    } catch (error) {
      this.logger.error('Error fetching user details', error);
      throw new BadRequestException('Failed to fetch user details');
    }
  }
}
