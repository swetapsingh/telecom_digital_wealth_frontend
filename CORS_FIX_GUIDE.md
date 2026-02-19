# 🔧 CORS Configuration & Troubleshooting Guide

## 🚨 Issue: Registration Failed / CORS Error

If you're seeing "Registration failed" or CORS errors, this means the backend API Gateway is blocking requests from the frontend.

---

## ✅ SOLUTION: Configure CORS in API Gateway

### Option 1: Using Configuration Properties (Recommended)

Add this to your API Gateway's `application.yaml` or `application.properties`:

#### application.yaml
```yaml
spring:
  cloud:
    gateway:
      globalcors:
        cors-configurations:
          '[/**]':
            allowedOrigins: 
              - "http://localhost:5173"
              - "http://localhost:3000"
            allowedMethods:
              - GET
              - POST
              - PUT
              - DELETE
              - OPTIONS
            allowedHeaders:
              - "*"
            allowCredentials: true
            maxAge: 3600
```

#### application.properties
```properties
spring.cloud.gateway.globalcors.cors-configurations.[/**].allowedOrigins=http://localhost:5173,http://localhost:3000
spring.cloud.gateway.globalcors.cors-configurations.[/**].allowedMethods=GET,POST,PUT,DELETE,OPTIONS
spring.cloud.gateway.globalcors.cors-configurations.[/**].allowedHeaders=*
spring.cloud.gateway.globalcors.cors-configurations.[/**].allowCredentials=true
spring.cloud.gateway.globalcors.cors-configurations.[/**].maxAge=3600
```

---

### Option 2: Using Java Configuration

Create a new file in your API Gateway project:

**File**: `src/main/java/com/yourpackage/config/CorsConfiguration.java`

```java
package com.yourpackage.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.reactive.CorsWebFilter;
import org.springframework.web.cors.reactive.UrlBasedCorsConfigurationSource;

import java.util.Arrays;

@Configuration
public class CorsConfiguration {

    @Bean
    public CorsWebFilter corsWebFilter() {
        org.springframework.web.cors.CorsConfiguration corsConfig = 
            new org.springframework.web.cors.CorsConfiguration();
        
        // Allow requests from frontend
        corsConfig.setAllowedOrigins(Arrays.asList(
            "http://localhost:5173",  // Vite default
            "http://localhost:3000"   // React default
        ));
        
        // Allow all HTTP methods
        corsConfig.setAllowedMethods(Arrays.asList(
            "GET", "POST", "PUT", "DELETE", "OPTIONS"
        ));
        
        // Allow all headers
        corsConfig.addAllowedHeader("*");
        
        // Allow credentials (cookies, authorization headers)
        corsConfig.setAllowCredentials(true);
        
        // Cache preflight response for 1 hour
        corsConfig.setMaxAge(3600L);
        
        UrlBasedCorsConfigurationSource source = 
            new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", corsConfig);
        
        return new CorsWebFilter(source);
    }
}
```

---

### Option 3: Quick Fix - Allow All Origins (Development Only)

**⚠️ WARNING: Only use this for local development, NOT for production!**

```java
package com.yourpackage.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.reactive.CorsWebFilter;
import org.springframework.web.cors.reactive.UrlBasedCorsConfigurationSource;

@Configuration
public class CorsConfiguration {

    @Bean
    public CorsWebFilter corsWebFilter() {
        org.springframework.web.cors.CorsConfiguration corsConfig = 
            new org.springframework.web.cors.CorsConfiguration();
        
        corsConfig.addAllowedOrigin("*");  // ⚠️ DEVELOPMENT ONLY
        corsConfig.addAllowedMethod("*");
        corsConfig.addAllowedHeader("*");
        
        UrlBasedCorsConfigurationSource source = 
            new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", corsConfig);
        
        return new CorsWebFilter(source);
    }
}
```

---

## 🔍 Debugging Steps

### Step 1: Check Backend is Running

Open your browser and go to:
```
http://localhost:8090/actuator/health
```

If you see a response, the API Gateway is running.

### Step 2: Test Registration Endpoint Directly

Use curl or Postman:

```bash
curl -X POST http://localhost:8090/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test123"}'
```

**Expected Response**:
```json
{
  "success": true,
  "message": "Customer registered successfully",
  "data": null
}
```

### Step 3: Check Browser Console

1. Open the frontend: http://localhost:5173
2. Open Browser DevTools (F12)
3. Go to Console tab
4. Try to register
5. Look for error messages

**Common Errors**:

#### CORS Error
```
Access to XMLHttpRequest at 'http://localhost:8090/auth/register' 
from origin 'http://localhost:5173' has been blocked by CORS policy
```
**Solution**: Add CORS configuration to API Gateway (see above)

#### Network Error
```
Network Error
ERR_NETWORK
```
**Solution**: 
- Check API Gateway is running on port 8090
- Check no firewall blocking
- Verify `baseURL` in axios.js is correct

#### Connection Refused
```
ERR_CONNECTION_REFUSED
```
**Solution**: Start the API Gateway service

---

## 🧪 Test CORS Configuration

After adding CORS configuration:

### Step 1: Restart API Gateway
```bash
# Stop the API Gateway
# Ctrl+C

# Start again
mvn spring-boot:run
```

### Step 2: Clear Browser Cache
- Press Ctrl+Shift+Delete
- Clear cache and cookies
- Or use Incognito mode

### Step 3: Test Registration
1. Go to http://localhost:5173/register
2. Fill in:
   - Email: `test@example.com`
   - Password: `Test123`
3. Click Register
4. Check console for detailed logs

---

## 📋 Verification Checklist

- [ ] API Gateway running on port 8090
- [ ] Customer Service running on port 9001
- [ ] CORS configuration added to API Gateway
- [ ] API Gateway restarted after CORS config
- [ ] Browser cache cleared
- [ ] Frontend running on port 5173
- [ ] No firewall blocking port 8090
- [ ] MySQL database running
- [ ] `customer_db` database created

---

## 🔧 Alternative Testing

If CORS is still not working, test without the frontend:

### Using Browser Console:
```javascript
// Open any website, then paste in console:
fetch('http://localhost:8090/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'test@example.com',
    password: 'Test123'
  })
})
.then(res => res.json())
.then(data => console.log('Success:', data))
.catch(err => console.error('Error:', err));
```

### Using Postman:
1. Create POST request to `http://localhost:8090/auth/register`
2. Set Header: `Content-Type: application/json`
3. Body (raw JSON):
```json
{
  "email": "test@example.com",
  "password": "Test123"
}
```
4. Send

If Postman works but browser doesn't = CORS issue

---

## 🎯 Quick Fix Summary

**The fastest way to fix CORS:**

1. **Add this to API Gateway `application.yaml`:**
```yaml
spring:
  cloud:
    gateway:
      globalcors:
        cors-configurations:
          '[/**]':
            allowedOrigins: "http://localhost:5173"
            allowedMethods: "*"
            allowedHeaders: "*"
            allowCredentials: true
```

2. **Restart API Gateway**
```bash
mvn spring-boot:run
```

3. **Test again**

---

## 🆘 Still Not Working?

### Check the following:

1. **API Gateway Console Logs**
   - Look for CORS-related errors
   - Check if request is reaching the gateway

2. **Browser Network Tab**
   - Open DevTools → Network tab
   - Try registration
   - Check the request to `/auth/register`
   - Look at Status Code:
     - 0 = CORS error
     - 404 = Wrong endpoint
     - 500 = Backend error
     - 200 = Success!

3. **Customer Service Logs**
   - Check if request is reaching Customer Service
   - Look for registration logic errors

---

## 📞 Backend Service Status Check

Run these in browser to verify services:

```
http://localhost:8761  → Eureka Dashboard (should show all services)
http://localhost:8090  → API Gateway
http://localhost:9001  → Customer Service
```

---

## ✅ Success Indicators

After fixing CORS, you should see:

1. **In Browser Console:**
```
Attempting registration with: {email: "test@example.com"}
Registration response: {data: {success: true, message: "Customer registered successfully"}}
```

2. **Toast Notification:**
```
✓ Registration successful! Please login.
```

3. **Redirect to login page**

---

## 🚀 Production CORS Configuration

For production, be more specific:

```yaml
spring:
  cloud:
    gateway:
      globalcors:
        cors-configurations:
          '[/**]':
            allowedOrigins: 
              - "https://yourdomain.com"
              - "https://www.yourdomain.com"
            allowedMethods:
              - GET
              - POST
              - PUT
              - DELETE
            allowedHeaders:
              - "Content-Type"
              - "Authorization"
            allowCredentials: true
            maxAge: 3600
```

**Never use `allowedOrigins: "*"` in production!**

---

## 📝 Notes

- **CORS** is a browser security feature
- It only affects browser requests, not Postman/curl
- The backend must explicitly allow frontend origin
- Without CORS config, all browser requests will fail
- OPTIONS requests (preflight) must also be allowed

---

**Status**: Ready to fix CORS
**Last Updated**: February 19, 2026
