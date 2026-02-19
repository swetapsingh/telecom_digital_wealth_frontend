# 🧪 Testing Scenarios - Complete Test Suite

## Test Environment Setup
- Backend: All services running on localhost
- Frontend: Running on http://localhost:5173
- Database: MySQL with all required databases

---

## 📝 Test Scenarios

### Test Case 1: User Registration
**Objective**: Verify new user can register successfully

**Steps**:
1. Navigate to http://localhost:5173
2. Click "Register" button
3. Enter email: `testuser@example.com`
4. Enter password: `TestPass123`
5. Click "Register"

**Expected Results**:
- ✅ Success toast message appears
- ✅ Redirects to login page
- ✅ User created in `customer_db`

**Error Scenarios to Test**:
- Email already exists → "Email already registered"
- Password less than 6 characters → "Password must be at least 6 characters"
- Invalid email format → Validation error

---

### Test Case 2: User Login
**Objective**: Verify registered user can login

**Steps**:
1. On login page, enter email: `testuser@example.com`
2. Enter password: `TestPass123`
3. Click "Login"

**Expected Results**:
- ✅ Success toast message
- ✅ JWT token stored in localStorage
- ✅ Customer ID stored in localStorage
- ✅ Redirects to Dashboard
- ✅ Navbar shows logout button

**Error Scenarios**:
- Wrong password → "Invalid credentials"
- Non-existent email → "Invalid credentials"
- Empty fields → Validation error

---

### Test Case 3: Dashboard Display
**Objective**: Verify dashboard shows correct data

**Pre-requisite**: User logged in

**Steps**:
1. After login, observe dashboard

**Expected Results**:
- ✅ Wallet Balance: ₹0 (for new user)
- ✅ Total Recharge: ₹0
- ✅ Active Plans: 0
- ✅ Total Investment: ₹0
- ✅ Welcome message displays
- ✅ Quick action cards visible
- ✅ All navigation links work

---

### Test Case 4: Customer Profile
**Objective**: Verify profile page displays correct information

**Pre-requisite**: User logged in

**Steps**:
1. Click "Profile" in navbar or "My Profile" card
2. Observe displayed information

**Expected Results**:
- ✅ Customer ID displayed (matches database)
- ✅ Email displayed correctly
- ✅ Member Since date shown
- ✅ Wallet Balance displayed (₹0 initially)

---

### Test Case 5: Wallet Recharge - Success
**Objective**: Verify wallet recharge functionality

**Pre-requisite**: User logged in

**Steps**:
1. Navigate to Wallet page
2. Enter amount: `5000`
3. Click "Recharge"

**Expected Results**:
- ✅ Success toast message
- ✅ Wallet balance updates to ₹5000
- ✅ Usage Summary shows:
  - Total Recharged: ₹5000
  - Total Used: ₹0
- ✅ Dashboard balance updates when navigated back
- ✅ Database `recharge_transactions` table has new entry

---

### Test Case 6: Wallet Recharge - Validation
**Objective**: Test recharge validation

**Steps**:
1. Try recharging with empty amount → Error
2. Try recharging with 0 → Error
3. Try recharging with negative amount → Error
4. Try recharging with valid amount (e.g., 1000) → Success

**Expected Results**:
- ✅ Validation prevents invalid amounts
- ✅ Error messages displayed
- ✅ Valid amount processes successfully

---

### Test Case 7: Investment Plans Display
**Objective**: Verify investment plans are fetched and displayed

**Pre-requisite**: 
- User logged in
- Investment plans created in database

**Steps**:
1. Navigate to Investments page
2. Observe available plans

**Expected Results**:
- ✅ All plans from database displayed
- ✅ Each plan shows:
  - Plan name
  - Minimum amount
  - Interest rate
  - Duration in months
- ✅ Amount input field visible
- ✅ Invest button visible

**Note**: If no plans visible, create plans in backend first:
```bash
POST http://localhost:8090/plans
{
  "planName": "Gold Plan",
  "minAmount": 1000,
  "interestRate": 7.5,
  "durationMonths": 12
}
```

---

### Test Case 8: Make Investment - Success
**Objective**: Verify investment functionality

**Pre-requisite**: 
- User logged in
- Wallet balance >= investment amount
- At least one investment plan exists

**Steps**:
1. Navigate to Investments page
2. In first plan, enter amount: `2000` (assuming min is 1000)
3. Click "Invest"

**Expected Results**:
- ✅ Success toast message
- ✅ Investment appears in "My Investments" table
- ✅ Shows correct plan name, amount, date, status (ACTIVE)
- ✅ Wallet balance decreased by investment amount
- ✅ Dashboard "Active Plans" count increased
- ✅ Dashboard "Total Investment" increased
- ✅ Database `investments` table has new entry

---

### Test Case 9: Make Investment - Insufficient Balance
**Objective**: Test investment with insufficient balance

**Pre-requisite**: User has low wallet balance

**Steps**:
1. Note current wallet balance (e.g., ₹500)
2. Try to invest ₹2000

**Expected Results**:
- ✅ Error toast: "Insufficient wallet balance"
- ✅ No investment created
- ✅ Wallet balance unchanged

---

### Test Case 10: Make Investment - Below Minimum
**Objective**: Test investment validation

**Pre-requisite**: Plan has minimum amount (e.g., ₹1000)

**Steps**:
1. Try to invest ₹500 in a plan with min ₹1000

**Expected Results**:
- ✅ Error message: "Minimum investment amount is ₹1000"
- ✅ No investment created

---

### Test Case 11: Redeem Investment
**Objective**: Verify redemption functionality

**Pre-requisite**: User has at least one ACTIVE investment

**Steps**:
1. Navigate to Investments page
2. In "My Investments", find an ACTIVE investment
3. Click "Redeem" button
4. Confirm in popup dialog

**Expected Results**:
- ✅ Confirmation dialog appears
- ✅ Success toast message after confirming
- ✅ Investment status changes to "REDEEMED"
- ✅ Wallet balance increased (principal + interest)
- ✅ "Redeem" button disabled or removed
- ✅ Dashboard stats updated
- ✅ Can no longer redeem same investment

**Calculation Example**:
- Investment: ₹1000
- Interest Rate: 7.5%
- Duration: 12 months
- Return: ₹1000 + (₹1000 × 0.075) = ₹1075 (approximately)

---

### Test Case 12: Portfolio Integration
**Objective**: Verify dashboard aggregates all data correctly

**Pre-requisite**: User has done various activities

**Steps**:
1. Perform the following:
   - Recharge: ₹5000
   - Invest: ₹2000 in Plan A
   - Invest: ₹1500 in Plan B
2. Navigate to Dashboard

**Expected Results**:
- ✅ Wallet Balance: ₹1500 (5000 - 2000 - 1500)
- ✅ Total Recharge: ₹5000
- ✅ Active Plans: 2
- ✅ Total Investment: ₹3500

---

### Test Case 13: Logout
**Objective**: Verify logout functionality

**Steps**:
1. Click "Logout" button in navbar
2. Observe behavior

**Expected Results**:
- ✅ Success toast message
- ✅ Redirects to login page
- ✅ JWT token removed from localStorage
- ✅ Customer ID removed from localStorage
- ✅ Cannot access protected routes
- ✅ Navbar shows Login/Register buttons
- ✅ Attempting to access /dashboard redirects to /login

---

### Test Case 14: Protected Routes Without Auth
**Objective**: Verify route protection

**Steps**:
1. Logout (or use incognito window)
2. Try to access: http://localhost:5173/dashboard

**Expected Results**:
- ✅ Automatically redirects to /login
- ✅ Same behavior for /wallet, /investments, /customer

---

### Test Case 15: Token Expiration (24 hours)
**Objective**: Verify token expiration handling

**Steps**:
1. Login and note the timestamp
2. Wait 24 hours OR manually expire token in localStorage
3. Try to access any protected page

**Expected Results**:
- ✅ Gets 401 Unauthorized from backend
- ✅ Automatically logged out
- ✅ Redirected to login page
- ✅ Must login again to continue

---

### Test Case 16: Concurrent Operations
**Objective**: Test system under load

**Steps**:
1. Open 2 browser tabs with same user
2. In Tab 1: Recharge ₹1000
3. In Tab 2: Immediately try to invest ₹1500

**Expected Results**:
- ✅ System handles concurrent requests
- ✅ Balance updates properly
- ✅ No race conditions
- ✅ One operation may fail due to insufficient balance

---

### Test Case 17: Multiple Investments Same Plan
**Objective**: Verify user can invest multiple times in same plan

**Steps**:
1. Invest ₹1000 in Gold Plan
2. Invest another ₹1500 in Gold Plan

**Expected Results**:
- ✅ Both investments created
- ✅ Both show as separate entries in "My Investments"
- ✅ Each can be redeemed independently
- ✅ Total Investment = ₹2500

---

### Test Case 18: Data Refresh After Operations
**Objective**: Verify UI updates after operations

**Steps**:
1. Note Dashboard balance: ₹5000
2. Go to Wallet and recharge ₹1000
3. Return to Dashboard

**Expected Results**:
- ✅ Dashboard shows updated balance: ₹6000
- ✅ No need to manually refresh page
- ✅ All stats reflect latest data

---

### Test Case 19: Navigation Flow
**Objective**: Test complete user journey

**Steps**:
1. Register → Login
2. Dashboard → View stats
3. Profile → View details
4. Wallet → Recharge ₹3000
5. Investments → Invest ₹1000 in a plan
6. Dashboard → Verify updated stats
7. Investments → Redeem investment
8. Wallet → Check updated balance
9. Logout

**Expected Results**:
- ✅ Smooth navigation throughout
- ✅ Data consistency across pages
- ✅ All operations complete successfully
- ✅ No errors in console

---

### Test Case 20: Error Handling
**Objective**: Verify proper error handling

**Steps to Test**:
1. Stop API Gateway → Try to login → Network error shown
2. Start Gateway → Login works
3. Stop Investment Service → Try to invest → Service unavailable error
4. Invalid data → Validation errors shown
5. 500 errors → Generic error message shown

**Expected Results**:
- ✅ User-friendly error messages
- ✅ No app crashes
- ✅ Can recover from errors
- ✅ Console logs errors for debugging

---

## 📊 Test Results Template

| Test Case | Status | Notes | Date Tested |
|-----------|--------|-------|-------------|
| TC-01: Registration | ⬜ | | |
| TC-02: Login | ⬜ | | |
| TC-03: Dashboard | ⬜ | | |
| TC-04: Profile | ⬜ | | |
| TC-05: Recharge Success | ⬜ | | |
| TC-06: Recharge Validation | ⬜ | | |
| TC-07: Plans Display | ⬜ | | |
| TC-08: Investment Success | ⬜ | | |
| TC-09: Insufficient Balance | ⬜ | | |
| TC-10: Below Minimum | ⬜ | | |
| TC-11: Redeem Investment | ⬜ | | |
| TC-12: Portfolio Integration | ⬜ | | |
| TC-13: Logout | ⬜ | | |
| TC-14: Protected Routes | ⬜ | | |
| TC-15: Token Expiration | ⬜ | | |
| TC-16: Concurrent Operations | ⬜ | | |
| TC-17: Multiple Investments | ⬜ | | |
| TC-18: Data Refresh | ⬜ | | |
| TC-19: Navigation Flow | ⬜ | | |
| TC-20: Error Handling | ⬜ | | |

Legend: ✅ Pass | ❌ Fail | ⬜ Not Tested

---

## 🐛 Known Limitations

1. **No transaction history**: Individual transactions not displayed (only summary)
2. **No interest calculation display**: Interest amount not shown separately on redemption
3. **No date range filters**: Cannot filter investments by date
4. **No search functionality**: Cannot search investments or plans
5. **No pagination**: All data loaded at once (may be slow with large datasets)

---

## 🎯 Success Criteria

All test cases should pass with:
- ✅ No console errors
- ✅ Proper error messages for failures
- ✅ Data consistency across pages
- ✅ Smooth navigation
- ✅ Fast load times (<2 seconds)

---

**Testing Status**: Ready for Testing
**Last Updated**: February 19, 2026
