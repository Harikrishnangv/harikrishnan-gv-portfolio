import { EngineeringLabModule } from '@core/models/portfolio.model';

export const ENGINEERING_LAB_MODULES: readonly EngineeringLabModule[] = [
  {
    id: 'rest-api',
    title: 'REST API & Validation',
    category: 'Spring Web MVC',
    summary:
      'Contract-first controller design with Bean Validation, explicit HTTP status semantics, and centralized exception responses.',
    illustrativeNote: 'Illustrative, original Spring Boot example safe for public documentation.',
    explanation: [
      'Controllers remain thin: they validate request payloads with Jakarta Bean Validation and delegate immediately to the service layer.',
      'Immutable Java records serve as Request/Response DTOs so internal JPA entities never leak directly over HTTP.',
      'A centralized @RestControllerAdvice handler translates domain exceptions into consistent machine-readable error envelopes.',
    ],
    codeLanguage: 'java',
    codeTitle: 'OrderController.java (Illustrative)',
    codeSnippet: `@RestController
@RequestMapping("/api/v1/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public ResponseEntity<OrderResponse> createOrder(
            @Valid @RequestBody CreateOrderRequest request,
            @AuthenticationPrincipal AuthenticatedUser user) {
        OrderResponse created = orderService.placeOrder(user.id(), request);
        URI location = URI.create("/api/v1/orders/" + created.orderReference());
        return ResponseEntity.created(location).body(created);
    }
}`,
    requestSample: {
      method: 'POST',
      endpoint: '/api/v1/orders',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer <jwt_access_token>',
      },
      body: `{
  "shippingAddressId": "addr_8921",
  "currency": "INR",
  "items": [
    { "sku": "HC-SUP-104", "quantity": 2 }
  ]
}`,
    },
    responseSample: {
      status: 201,
      statusText: 'Created',
      latencyLabel: 'Illustrative HTTP 201 Contract',
      body: `{
  "orderReference": "ORD-2026-00419",
  "status": "PENDING_PAYMENT",
  "totalAmount": 1480.00,
  "currency": "INR",
  "createdAt": "2026-11-29T07:32:10Z"
}`,
    },
    flowSteps: [
      '1. DispatcherServlet routes POST /api/v1/orders',
      '2. @Valid triggers Jakarta Bean Validation on DTO',
      '3. OrderService executes transactional business checks',
      '4. ResponseEntity returns 201 Created with Location header',
    ],
  },
  {
    id: 'jwt-auth',
    title: 'JWT Security Filter',
    category: 'Spring Security',
    summary:
      'Stateless authentication filter chain validating signed bearer tokens and enforcing role-scoped authorization before controller execution.',
    illustrativeNote: 'Illustrative, original security configuration example.',
    explanation: [
      'SessionCreationPolicy.STATELESS ensures horizontal scalability without server-side HTTP session state.',
      'A OncePerRequestFilter extracts the Authorization header, verifies signature & expiration, and sets SecurityContextHolder cleanly.',
      'Method-level and route-level rules prevent unauthenticated or unauthorized access to sensitive healthcare endpoints.',
    ],
    codeLanguage: 'java',
    codeTitle: 'JwtAuthenticationFilter.java (Illustrative)',
    codeSnippet: `@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtTokenProvider tokenProvider;

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain)
            throws ServletException, IOException {
        resolveBearerToken(request)
            .filter(tokenProvider::validateSignatureAndExpiry)
            .map(tokenProvider::toAuthentication)
            .ifPresent(auth -> SecurityContextHolder.getContext().setAuthentication(auth));

        filterChain.doFilter(request, response);
    }
}`,
    requestSample: {
      method: 'GET',
      endpoint: '/api/v1/crm/patients/summary',
      headers: {
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.illustrative_payload.signature',
      },
    },
    responseSample: {
      status: 200,
      statusText: 'OK',
      latencyLabel: 'Authenticated SecurityContext',
      body: `{
  "authenticated": true,
  "principalRole": "ROLE_COORDINATOR",
  "scope": ["crm:read", "appointments:read"],
  "recordsCount": 24
}`,
    },
    flowSteps: [
      '1. Request enters Spring Security FilterChainProxy',
      '2. JwtAuthenticationFilter parses Bearer token',
      '3. Signature, issuer, and expiry claims verified',
      '4. SecurityContext populated for downstream @PreAuthorize',
    ],
  },
  {
    id: 'jpa-database',
    title: 'JPA & Database Layer',
    category: 'Hibernate / MySQL / MongoDB',
    summary:
      'Transactional consistency, N+1 query prevention with entity graphs/fetch joins, and clear relational vs. document storage boundaries.',
    illustrativeNote: 'Illustrative data access pattern showing transactional safety.',
    explanation: [
      'Relational core entities (orders, invoices, user profiles) live in MySQL with strict foreign-key and ACID transaction guarantees.',
      'Read-only queries use @Transactional(readOnly = true) to avoid unnecessary Hibernate dirty-checking overhead.',
      'JOIN FETCH / @EntityGraph prevents N+1 queries when loading parent records alongside child line items.',
    ],
    codeLanguage: 'java',
    codeTitle: 'OrderRepository.java (Illustrative)',
    codeSnippet: `public interface OrderRepository extends JpaRepository<OrderEntity, Long> {

    @Query("""
           SELECT o FROM OrderEntity o
           JOIN FETCH o.items
           WHERE o.orderReference = :reference
             AND o.customerId = :customerId
           """)
    Optional<OrderEntity> findOwnedOrderWithItems(
        @Param("reference") String reference,
        @Param("customerId") Long customerId
    );
}`,
    requestSample: {
      method: 'GET',
      endpoint: '/api/v1/orders/ORD-2026-00419',
      headers: {
        Authorization: 'Bearer <jwt_access_token>',
      },
    },
    responseSample: {
      status: 200,
      statusText: 'OK',
      latencyLabel: 'Single JOIN FETCH Query',
      body: `{
  "orderReference": "ORD-2026-00419",
  "ownershipVerified": true,
  "items": [
    { "sku": "HC-SUP-104", "quantity": 2, "unitPrice": 740.00 }
  ],
  "persistenceEngine": "MySQL + Hibernate"
}`,
    },
    flowSteps: [
      '1. Service opens read-only transaction boundary',
      '2. Ownership check scoped directly inside query predicate',
      '3. Single JOIN FETCH avoids N+1 child selects',
      '4. Entity mapped cleanly to immutable response DTO',
    ],
  },
  {
    id: 'payment-webhook',
    title: 'Payment & Webhook Flow',
    category: 'Third-Party Integrations',
    summary:
      'Idempotent payment confirmation and signature-verified webhook handling designed to tolerate retries and network flakiness.',
    illustrativeNote:
      'Illustrative gateway integration pattern; not tied to proprietary client keys.',
    explanation: [
      'Webhook payloads are authenticated via HMAC signature comparison before parsing business events.',
      'Idempotency checks ensure duplicate gateway retries never double-credit or corrupt an already settled order.',
      'Outbound integration clients enforce explicit connect/read timeouts so slow third parties never exhaust server threads.',
    ],
    codeLanguage: 'java',
    codeTitle: 'PaymentWebhookService.java (Illustrative)',
    codeSnippet: `@Service
public class PaymentWebhookService {

    @Transactional
    public WebhookAck handleGatewayEvent(String signature, String rawPayload) {
        signatureVerifier.assertValidHmac(signature, rawPayload);
        GatewayEvent event = objectMapper.readValue(rawPayload, GatewayEvent.class);

        if (webhookEventLogRepository.existsByExternalEventId(event.eventId())) {
            return WebhookAck.alreadyProcessed(event.eventId());
        }

        orderStateService.applyPaymentTransition(event.orderReference(), event.status());
        webhookEventLogRepository.save(WebhookEventLog.processed(event.eventId()));
        return WebhookAck.accepted(event.eventId());
    }
}`,
    requestSample: {
      method: 'POST',
      endpoint: '/api/v1/webhooks/payments',
      headers: {
        'Content-Type': 'application/json',
        'X-Webhook-Signature': 'sha256=illustrative_hmac_digest',
      },
      body: `{
  "eventId": "evt_pay_991204",
  "orderReference": "ORD-2026-00419",
  "status": "PAYMENT_CAPTURED"
}`,
    },
    responseSample: {
      status: 200,
      statusText: 'OK',
      latencyLabel: 'Idempotent Webhook Ack',
      body: `{
  "acknowledged": true,
  "eventId": "evt_pay_991204",
  "orderStatus": "CONFIRMED",
  "duplicateDelivery": false
}`,
    },
    flowSteps: [
      '1. Gateway POSTs signed webhook event payload',
      '2. Constant-time HMAC signature verification succeeds',
      '3. Event ID checked against processed-events table',
      '4. Order transitions atomically and returns 200 OK',
    ],
  },
];
