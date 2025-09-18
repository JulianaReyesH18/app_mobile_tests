# TestID for E2E Testing - Account Verification Flow

This document describes all the testID added to the components of the account verification flow to facilitate E2E testing with Detox.

## TestID Centralization

All testID are centralized in the file `app/common/constants/testIds.ts` to help prevent duplicates and maintain consistency throughout the application.

```typescript
import {TEST_IDS} from '@app/common/constants/testIds';

// Usage in components
<View testID={TEST_IDS.SPLASH_SCREEN}>
```

## Account Verification Flow

### 1. Splash Screen (Welcome screen)

**File:** `app/common/components/SplashScreen.tsx`

| Element        | TestID          | Constant                 | Description                  |
| -------------- | --------------- | ------------------------ | ---------------------------- |
| Main container | `splash-screen` | `TEST_IDS.SPLASH_SCREEN` | Main container of the screen |
| Logo           | `splash-logo`   | `TEST_IDS.SPLASH_LOGO`   | Application logo             |

### 2. Phone Number Input Screen

**File:** `app/features/auth/presentation/screens/verify_account/VerifiyAccountScreen.tsx`

| Element                 | TestID                  | Constant                         | Description                     |
| ----------------------- | ----------------------- | -------------------------------- | ------------------------------- |
| Main container          | `verify-account-screen` | `TEST_IDS.VERIFY_ACCOUNT_SCREEN` | Main container of the screen    |
| Phone input             | `phone-input`           | `TEST_IDS.PHONE_INPUT`           | Field to enter phone number     |
| Country selector        | `country-picker-button` | `TEST_IDS.COUNTRY_PICKER_BUTTON` | Button to select country        |
| Country flag            | `country-flag-image`    | `TEST_IDS.COUNTRY_FLAG_IMAGE`    | Country flag image              |
| "Verify account" button | `verify-account-button` | `TEST_IDS.VERIFY_ACCOUNT_BUTTON` | Main button to verify account   |
| "Login" button          | `login-button`          | `TEST_IDS.LOGIN_BUTTON`          | Secondary button to go to login |

### 3. Code Verification Screen

**File:** `app/features/auth/presentation/screens/verify_account/VerifyAccountCodeScreen.tsx`

| Element               | TestID                       | Constant                              | Description                   |
| --------------------- | ---------------------------- | ------------------------------------- | ----------------------------- |
| Main container        | `verify-account-code-screen` | `TEST_IDS.VERIFY_ACCOUNT_CODE_SCREEN` | Main container of the screen  |
| OTP code input        | `otp-code-input`             | `TEST_IDS.OTP_CODE_INPUT`             | Field to enter 6-digit code   |
| "Request code" button | `request-code-button`        | `TEST_IDS.REQUEST_CODE_BUTTON`        | Button to request new code    |
| "Verify code" button  | `verify-code-button`         | `TEST_IDS.VERIFY_CODE_BUTTON`         | Button to verify entered code |

### 4. Password Creation Screen

**File:** `app/features/auth/presentation/screens/create_password/CreatePasswordScreen.tsx`

| Element                           | TestID                              | Constant                                     | Description                         |
| --------------------------------- | ----------------------------------- | -------------------------------------------- | ----------------------------------- |
| Main container                    | `create-password-screen`            | `TEST_IDS.CREATE_PASSWORD_SCREEN`            | Main container of the screen        |
| New password input                | `new-password-input`                | `TEST_IDS.NEW_PASSWORD_INPUT`                | Field to enter new password         |
| Password visibility toggle        | `toggle-password-visibility`        | `TEST_IDS.TOGGLE_PASSWORD_VISIBILITY`        | Button to show/hide password        |
| Repeat password input             | `repeat-password-input`             | `TEST_IDS.REPEAT_PASSWORD_INPUT`             | Field to repeat password            |
| Repeat password visibility toggle | `toggle-repeat-password-visibility` | `TEST_IDS.TOGGLE_REPEAT_PASSWORD_VISIBILITY` | Button to show/hide repeat password |
| "Finish registration" button      | `finish-registration-button`        | `TEST_IDS.FINISH_REGISTRATION_BUTTON`        | Button to complete registration     |

## Login Flow

### 1. Login Screen

**File:** `app/features/auth/presentation/screens/login/LoginScreen.tsx`

| Element                    | TestID                  | Constant                         | Description                           |
| -------------------------- | ----------------------- | -------------------------------- | ------------------------------------- |
| Main container             | `login-screen`          | `TEST_IDS.LOGIN_SCREEN`          | Main container of the screen          |
| Phone input                | `phone-input`           | `TEST_IDS.PHONE_INPUT`           | Field to enter phone number           |
| Password input             | `login-password-input`  | `TEST_IDS.LOGIN_PASSWORD_INPUT`  | Field to enter password               |
| Password visibility toggle | `login-password-toggle` | `TEST_IDS.LOGIN_PASSWORD_TOGGLE` | Button to show/hide password          |
| "Login" button             | `login-submit-button`   | `TEST_IDS.LOGIN_SUBMIT_BUTTON`   | Button to submit login                |
| "Forgot password" link     | `forgot-password-link`  | `TEST_IDS.FORGOT_PASSWORD_LINK`  | Link to forgot password flow          |
| Error message              | `auth-error-text`       | `TEST_IDS.AUTH_ERROR_TEXT`       | Error message display                 |
| Loading overlay            | `logging-in-overlay`    | `TEST_IDS.LOGGING_IN_OVERLAY`    | Loading overlay during authentication |
| "Verify account" link      | `verify-account-link`   | `TEST_IDS.VERIFY_ACCOUNT_LINK`   | Link to account verification flow     |

## Proposals Flow

### 1. Proposals Screen

**File:** `app/features/proposals/presentation/screens/AllProposalsScreen.tsx`

| Element             | TestID                         | Constant                                | Description                    |
| ------------------- | ------------------------------ | --------------------------------------- | ------------------------------ |
| Main container      | `proposals-screen`             | `TEST_IDS.PROPOSALS_SCREEN`             | Main container of the screen   |
| Card stack          | `proposals-card-stack`         | `TEST_IDS.PROPOSALS_CARD_STACK`         | Stack of proposal cards        |
| Individual card     | `proposal-card`                | `TEST_IDS.PROPOSAL_CARD`                | Individual proposal card       |
| Approve button      | `proposal-approve-button`      | `TEST_IDS.PROPOSAL_APPROVE_BUTTON`      | Button to approve proposal     |
| Reject button       | `proposal-reject-button`       | `TEST_IDS.PROPOSAL_REJECT_BUTTON`       | Button to reject proposal      |
| Skip button         | `proposal-skip-button`         | `TEST_IDS.PROPOSAL_SKIP_BUTTON`         | Button to skip proposal        |
| Publish time button | `proposal-publish-time-button` | `TEST_IDS.PROPOSAL_PUBLISH_TIME_BUTTON` | Button to change publish time  |
| Undo button         | `undo-button`                  | `TEST_IDS.UNDO_BUTTON`                  | Button to undo approval        |
| Empty state         | `empty-proposals-state`        | `TEST_IDS.EMPTY_PROPOSALS_STATE`        | Empty state when no proposals  |
| Actions container   | `proposal-actions-container`   | `TEST_IDS.PROPOSAL_ACTIONS_CONTAINER`   | Container for action buttons   |
| Footer              | `proposal-footer`              | `TEST_IDS.PROPOSAL_FOOTER`              | Footer with additional actions |

### 2. Proposal Action Buttons

**File:** Various components using `ProposalActionButton`

| Element               | TestID                           | Constant                                  | Description                     |
| --------------------- | -------------------------------- | ----------------------------------------- | ------------------------------- |
| Schedule button       | `proposal-schedule-button`       | `TEST_IDS.PROPOSAL_SCHEDULE_BUTTON`       | Button to schedule proposal     |
| History button        | `proposal-history-button`        | `TEST_IDS.PROPOSAL_HISTORY_BUTTON`        | Button to view feedback history |
| Status button         | `proposal-status-button`         | `TEST_IDS.PROPOSAL_STATUS_BUTTON`         | Button showing proposal status  |
| Empty schedule button | `proposal-empty-schedule-button` | `TEST_IDS.PROPOSAL_EMPTY_SCHEDULE_BUTTON` | Schedule button in empty state  |

## Important Notes

- All testID follow a consistent naming convention
- TestID are descriptive and easy to understand
- TestID have been added to both main containers and interactive elements
- Reusable components (like PrimaryButton) now support testID
- TestID are designed to facilitate E2E testing with Detox
- **Important:** Always import and use `TEST_IDS` constants instead of hardcoded strings
