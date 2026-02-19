# 🚀 Quick Start Guide - Frontend & Backend Connection

## Prerequisites
- ✅ All backend services running on correct ports
- ✅ MySQL databases created
- ✅ Node.js installed

## Start Backend (Terminal 1-6)
```bash
# Terminal 1: Eureka Server
cd eureka-server/eureka-server
mvn spring-boot:run

# Terminal 2: API Gateway (wait 30 seconds after Eureka)
cd api-gateway/api-gateway
mvn spring-boot:run

# Terminal 3: Customer Service
cd customer-service/customer-service
mvn spring-boot:run

# Terminal 4: Telecom Usage Service
cd telecom-usage-service/telecom-usage-service
mvn spring-boot:run

# Terminal 5: Investment Service
cd investment-service/investment-service
mvn spring-boot:run

# Terminal 6: Portfolio Service
cd portfolio-service/portfolio-service
mvn spring-boot:run
```

## Verify Backend Services
Open browser: `http://localhost:8761`
- All services should show as "UP"

## Start Frontend (Terminal 7)
```bash
cd telecom-digital-wealth-frontend
npm install
npm run dev
```

## Test the Application
1. Open `http://localhost:5173`
2. Register: `test@example.com` / `Test123`
3. Login with same credentials
4. Test Recharge: Go to Wallet → Enter 5000 → Click Recharge
5. Test Investment: Go to Investments → Enter amount → Click Invest
6. Test Redeem: Click Redeem on active investment

## Quick API Test (Optional)
```bash
# Register
curl -X POST http://localhost:8090/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test123"}'

# Login
curl -X POST http://localhost:8090/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test123"}'
```

## Common Ports
- Frontend: `5173`
- API Gateway: `8090`
- Eureka: `8761`
- Customer Service: `9001`
- Telecom Service: `8082`
- Investment Service: `8083`
- Portfolio Service: `8084`

## Important Notes
- JWT token expires in 24 hours
- Minimum password length: 6 characters
- Investment amount must meet plan minimum
- Recharge amount must be positive

## Troubleshooting
- **Network Error**: Check API Gateway is running on 8090
- **401 Error**: Token expired, logout and login again
- **503 Error**: Backend service is down, check Eureka dashboard
- **Insufficient Balance**: Recharge wallet first

## Success Indicators
✅ Can register and login
✅ Dashboard shows data
✅ Can recharge wallet
✅ Can make investments
✅ Can redeem investments

---

**Status**: 🟢 Production Ready
**Last Updated**: February 19, 2026
