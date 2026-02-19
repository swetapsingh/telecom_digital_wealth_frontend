# 🔧 API Gateway CORS Configuration - Complete Backend Setup

## 📍 Your Backend Structure

Your API Gateway is likely structured like this:
```
api-gateway/
├── src/
│   └── main/
│       ├── java/
│       │   └── com/
│       │       └── [your-package]/
│       │           ├── ApiGatewayApplication.java
│       │           └── config/  (create this folder)
│       └── resources/
│           └── application.yaml (or application.properties)
└── pom.xml
```

---

## ✅ METHOD 1: YAML Configuration (EASIEST - RECOMMENDED)

### Step 1: Locate Your Configuration File

Navigate to your API Gateway project:
```
api-gateway/api-gateway/src/main/resources/
```

You should find either:
- `application.yaml` OR
- `application.properties`

---

### Step 2A: If Using `application.yaml`

**Open the file**: `api-gateway/api-gateway/src/main/resources/application.yaml`

**Add this configuration** (paste it at the bottom or under `spring:` section):

```yaml
spring:
  application:
    name: api-gateway
  cloud:
    gateway:
      # Your existing routes configuration
      routes:
        # ... your existing routes ...
      
      # ADD THIS CORS CONFIGURATION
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

**Complete Example** of how your `application.yaml` should look:

```yaml
server:
  port: 8090

spring:
  application:
    name: api-gateway
  cloud:
    gateway:
      routes:
        - id: customer-service
          uri: lb://CUSTOMER-SERVICE
          predicates:
            - Path=/auth/**, /customers/**
        
        - id: telecom-service
          uri: lb://TELECOM-SERVICE
          predicates:
            - Path=/usage/**
        
        - id: investment-service
          uri: lb://INVESTMENT-SERVICE
          predicates:
            - Path=/plans/**, /invest/**, /investments/**, /redeem/**
        
        - id: portfolio-service
          uri: lb://PORTFOLIO-SERVICE
          predicates:
            - Path=/portfolio/**
      
      # CORS CONFIGURATION - ADD THIS SECTION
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

eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka/
```

---

### Step 2B: If Using `application.properties`

**Open the file**: `api-gateway/api-gateway/src/main/resources/application.properties`

**Add these lines** (paste at the bottom):

```properties
# CORS Configuration
spring.cloud.gateway.globalcors.cors-configurations.[/**].allowedOrigins=http://localhost:5173,http://localhost:3000
spring.cloud.gateway.globalcors.cors-configurations.[/**].allowedMethods=GET,POST,PUT,DELETE,OPTIONS
spring.cloud.gateway.globalcors.cors-configurations.[/**].allowedHeaders=*
spring.cloud.gateway.globalcors.cors-configurations.[/**].allowCredentials=true
spring.cloud.gateway.globalcors.cors-configurations.[/**].maxAge=3600
```

---

## ✅ METHOD 2: Java Configuration (More Control)

If you prefer Java configuration or YAML doesn't work:

### Step 1: Create Config Package

In your API Gateway project, create this folder structure:
```
api-gateway/src/main/java/com/[yourpackage]/config/
```

### Step 2: Create CorsConfiguration.java

**File**: `api-gateway/src/main/java/com/[yourpackage]/config/CorsConfiguration.java`

**Copy this complete code**:

```java
package com.yourpackage.config;  // CHANGE THIS to match your package

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.reactive.CorsWebFilter;
import org.springframework.web.cors.reactive.UrlBasedCorsConfigurationSource;

import java.util.Arrays;
import java.util.Collections;

@Configuration
public class CorsConfig {

    @Bean
    public CorsWebFilter corsWebFilter() {
        
        CorsConfiguration corsConfiguration = new CorsConfiguration();
        
        // Allow requests from your React frontend
        corsConfiguration.setAllowedOrigins(Arrays.asList(
            "http://localhost:5173",  // Vite (your current frontend)
            "http://localhost:3000"   // Create React App (alternative)
        ));
        
        // Allow all HTTP methods
        corsConfiguration.setAllowedMethods(Arrays.asList(
            "GET", 
            "POST", 
            "PUT", 
            "DELETE", 
            "OPTIONS"
        ));
        
        // Allow all headers
        corsConfiguration.setAllowedHeaders(Collections.singletonList("*"));
        
        // Allow credentials (cookies, authorization headers, etc.)
        corsConfiguration.setAllowCredentials(true);
        
        // How long the browser should cache the CORS response (in seconds)
        corsConfiguration.setMaxAge(3600L);
        
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", corsConfiguration);
        
        return new CorsWebFilter(source);
    }
}
```

**Important**: Change `package com.yourpackage.config;` to match your actual package name!

Example:
- If your main class is in `com.example.apigateway`, use `package com.example.apigateway.config;`
- If your main class is in `com.telecom.gateway`, use `package com.telecom.gateway.config;`

---

## ✅ METHOD 3: Quick Development Fix (NOT for Production)

**⚠️ WARNING: Use only for local testing**

If you just want to test quickly, use this Java config:

```java
package com.yourpackage.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.reactive.CorsWebFilter;
import org.springframework.web.cors.reactive.UrlBasedCorsConfigurationSource;

@Configuration
public class CorsConfig {

    @Bean
    public CorsWebFilter corsWebFilter() {
        CorsConfiguration corsConfiguration = new CorsConfiguration();
        
        // ⚠️ ALLOW ALL ORIGINS - DEVELOPMENT ONLY!
        corsConfiguration.addAllowedOrigin("*");
        corsConfiguration.addAllowedMethod("*");
        corsConfiguration.addAllowedHeader("*");
        
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", corsConfiguration);
        
        return new CorsWebFilter(source);
    }
}
```

**Note**: This allows ALL origins - only use for local development testing!

---

## 🔄 After Adding CORS Configuration

### Step 1: Stop API Gateway
```bash
# Press Ctrl+C to stop the running API Gateway
```

### Step 2: Rebuild (Optional but Recommended)
```bash
cd api-gateway/api-gateway
mvn clean install
```

### Step 3: Start API Gateway
```bash
mvn spring-boot:run
```

### Step 4: Verify in Logs

Look for these lines in the console output:
```
Started ApiGatewayApplication in X.XXX seconds
```

You might also see (if logging is enabled):
```
Mapped [/**] onto public reactor.core.publisher.Mono...
```

---

## ✅ Testing CORS Configuration

### Test 1: Using PowerShell

```powershell
# Test OPTIONS request (preflight)
Invoke-WebRequest -Uri "http://localhost:8090/auth/register" `
  -Method OPTIONS `
  -Headers @{
    "Origin"="http://localhost:5173"
    "Access-Control-Request-Method"="POST"
  } `
  -UseBasicParsing
```

**Expected**: Should return status 200 with CORS headers

### Test 2: Using Your Frontend

1. Open: http://localhost:5173/register
2. Open Browser DevTools (F12)
3. Go to Console tab
4. Try to register:
   - Email: `newuser@example.com`
   - Password: `Test123`
5. Check console - should see:
   ```
   Attempting registration with: {email: "newuser@example.com"}
   Registration response: {data: {success: true, ...}}
   ```

### Test 3: Using Test Tool

Open: http://localhost:5173/test-backend.html
Click "Run Full Diagnosis"

Should show:
```
✅ CORS appears to be configured
```

---

## 🔍 Troubleshooting

### Issue 1: CORS Still Not Working

**Check 1**: Verify file location
```
api-gateway/src/main/resources/application.yaml
```

**Check 2**: Verify indentation in YAML (use spaces, not tabs)
```yaml
spring:
  cloud:
    gateway:
      globalcors:    # Must be under gateway
```

**Check 3**: Check for syntax errors
- YAML is indentation-sensitive
- Use 2 spaces for each level
- No tabs allowed

**Check 4**: Restart API Gateway completely
```bash
# Stop and start again
mvn spring-boot:run
```

### Issue 2: "allowedOrigins cannot contain the special value *"

If you see this error with `allowCredentials: true`, you must specify exact origins:

```yaml
allowedOrigins: 
  - "http://localhost:5173"
# NOT this:
# allowedOrigins: "*"
```

### Issue 3: Still Getting CORS Error

**Try adding this to your YAML** (more permissive for development):

```yaml
spring:
  cloud:
    gateway:
      globalcors:
        add-to-simple-url-handler-mapping: true
        cors-configurations:
          '[/**]':
            allowedOriginPatterns: "*"
            allowedMethods: "*"
            allowedHeaders: "*"
            allowCredentials: true
            maxAge: 3600
```

Note: Use `allowedOriginPatterns` instead of `allowedOrigins` for more flexibility.

---

## 📋 Verification Checklist

After adding CORS and restarting:

- [ ] API Gateway restarted successfully
- [ ] No errors in API Gateway console
- [ ] Frontend can register new user
- [ ] Frontend can login
- [ ] Browser console shows no CORS errors
- [ ] Network tab shows successful requests

---

## 🎯 Configuration Explained

### What Each Setting Does:

```yaml
allowedOrigins: "http://localhost:5173"
```
→ Allows requests ONLY from your React frontend

```yaml
allowedMethods: [GET, POST, PUT, DELETE, OPTIONS]
```
→ Allows these HTTP methods from frontend

```yaml
allowedHeaders: "*"
```
→ Allows all headers (including Authorization with JWT)

```yaml
allowCredentials: true
```
→ Allows cookies and authorization headers

```yaml
maxAge: 3600
```
→ Browser caches CORS preflight response for 1 hour

---

## 🚀 Production Configuration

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

**Never use `*` in production!**

---

## 📞 Need Help Finding Your Package Name?

Open this file in your API Gateway:
```
api-gateway/src/main/java/.../ApiGatewayApplication.java
```

Look at the first line:
```java
package com.example.apigateway;  // This is your package
```

Use the same package path + `.config` for your CORS configuration:
```java
package com.example.apigateway.config;
```

---

## ✅ Recommended Approach

**For your project, I recommend:**

1. **Use Method 1 (YAML)** - Simplest and cleanest
2. Add to `application.yaml` in your API Gateway
3. Restart API Gateway
4. Test with your frontend

**YAML configuration is:**
- ✅ Easier to read and modify
- ✅ No code compilation needed
- ✅ Standard Spring Boot approach
- ✅ Can be changed without rebuilding

---

## 🎉 Success Verification

After proper CORS configuration, you should be able to:

✅ Register from frontend (http://localhost:5173/register)
✅ Login from frontend
✅ Access Dashboard
✅ Recharge wallet
✅ Make investments
✅ All API calls work from browser

---

**Quick Summary:**
1. Add CORS config to `api-gateway/src/main/resources/application.yaml`
2. Restart API Gateway
3. Test registration from frontend
4. Done! 🚀

---

**Last Updated**: February 19, 2026
**Status**: Ready to implement
