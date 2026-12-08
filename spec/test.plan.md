# EventHub Test Plan

## Application Overview

Comprehensive Playwright test plan for the authenticated EventHub practice application, covering home navigation, event discovery and filtering, ticket booking validation and confirmation, booking management, logout, and admin event creation. Scenarios assume a fresh browser context and use the existing setup seed for authentication unless a scenario explicitly requires a logged-out state.

## Test Scenarios

### 1. Home and Navigation

**Seed:** `tests/seed.spec.ts`

#### 1.1. Verified authenticated home page and primary navigation

**File:** `tests/home-navigation.spec.ts`

**Steps:**
  1. Open the EventHub application URL.
    - expect: The page title contains "EventHub — Discover & Book Events".
    - expect: The heading "Discover & Book Amazing Events" is visible.
    - expect: The authenticated email is shown and "Logout" is available.
    - expect: Home, Events, My Bookings, API Docs, and Admin controls are visible.
  2. Activate the "Browse Events" link.
    - expect: The browser navigates to `/events`.
    - expect: The "Upcoming Events" heading is visible.
  3. Navigate to Home, My Bookings, and Events using the header links.
    - expect: Each control reaches the expected route.
    - expect: The active page content renders without errors.

#### 1.2. Footer and external destination links

**File:** `tests/navigation-links.spec.ts`

**Steps:**
  1. Scroll to the footer and inspect the application and external links.
    - expect: EventHub footer links for Browse Events, My Bookings, Manage Events, and API Documentation are present.
    - expect: Application links point to the correct local routes.
    - expect: External academy and hiring links open valid external destinations.

### 2. Event Discovery and Filtering

**Seed:** `tests/seed.spec.ts`

#### 2.1. Search events by title or venue

**File:** `tests/event-search.spec.ts`

**Steps:**
  1. Open `/events`.
    - expect: The search textbox labeled "Search events, venues…" is visible.
    - expect: At least one event card is displayed.
  2. Enter the title "Dilli Diwali Mela" in search.
    - expect: A matching Dilli Diwali Mela card is visible.
    - expect: Non-matching event cards are not displayed.
  3. Clear search and enter a venue fragment such as "Pragati Maidan".
    - expect: The matching venue card is displayed.
    - expect: Clearing search restores the event list.
  4. Enter text that matches no event.
    - expect: No matching event cards are shown.
    - expect: A clear no-results state is displayed if implemented.

#### 2.2. Filter events by category and city

**File:** `tests/event-filters.spec.ts`

**Steps:**
  1. Open `/events`.
    - expect: Category and city comboboxes show their default "All" values.
  2. Select Festival from Category.
    - expect: Every displayed event belongs to the Festival category.
    - expect: An appropriate event count is shown or non-Festival events are excluded.
  3. Select Delhi from City while the Festival category remains selected.
    - expect: Only Festival events in Delhi are displayed.
    - expect: The Dilli Diwali Mela card remains visible.
  4. Reset Category and City to All.
    - expect: The original event list is restored.

#### 2.3. Event card navigation and details

**File:** `tests/event-details.spec.ts`

**Steps:**
  1. Open `/events`.
    - expect: Event cards show title, date, venue, price, seat availability, category, and Book Now.
  2. Select the Dilli Diwali Mela title or Book Now link.
    - expect: The browser navigates to `/events/285`.
    - expect: The event title, image, category, description, price, and booking form are visible.
  3. Use the breadcrumb or Events link to return to the listing.
    - expect: The browser returns to `/events`.
    - expect: The listing remains usable.

### 3. Ticket Booking

**Seed:** `tests/seed.spec.ts`

#### 3.1. Complete a valid ticket booking

**File:** `tests/book-event.spec.ts`

**Steps:**
  1. Open `/events/285`.
    - expect: The booking form and Confirm Booking button are visible.
    - expect: The price per ticket is $300.
  2. Submit valid values for Full Name, Email, and Phone Number.
    - expect: No inline or browser validation errors remain.
    - expect: The booking is confirmed and a success message is displayed.
  3. Open My Bookings.
    - expect: The newly booked event appears in the user's booking list.
    - expect: The booking count or card details reflect the new booking.

#### 3.2. Validate required booking fields

**File:** `tests/booking-validation.spec.ts`

**Steps:**
  1. Open `/events/285` and leave all three customer fields empty.
    - expect: The booking form is ready for input.
  2. Click Confirm Booking.
    - expect: The form is not submitted successfully.
    - expect: Required-field validation is shown for missing values.
  3. Enter a Full Name only and confirm.
    - expect: Email and Phone Number validation remains visible.
    - expect: No booking appears in My Bookings.

#### 3.3. Validate booking email and phone formats

**File:** `tests/booking-format-validation.spec.ts`

**Steps:**
  1. Open `/events/285` and enter a valid name but invalid email such as "invalid-email" and invalid phone text.
    - expect: Invalid values remain entered for correction.
  2. Click Confirm Booking.
    - expect: The form rejects or highlights the invalid email and phone values.
    - expect: No success confirmation or booking record is created.
  3. Replace invalid values with a valid email and phone number, then confirm.
    - expect: Validation clears.
    - expect: Booking completes successfully.

#### 3.4. Respect seat availability and ticket quantity

**File:** `tests/booking-seat-limit.spec.ts`

**Steps:**
  1. Open an event with low seat availability, such as Dilli Diwali Mela with 8 seats left.
    - expect: The ticket quantity control reflects the available-seat constraint.
  2. Attempt to select more tickets than are available.
    - expect: The quantity cannot exceed available seats or the system rejects the booking with a clear error.
    - expect: No booking is confirmed for an unavailable quantity.
  3. Attempt to select zero or a negative quantity if the control permits entry.
    - expect: The form rejects the quantity.
    - expect: A valid positive quantity is required.

### 4. Booking Management

**Seed:** `tests/seed.spec.ts`

#### 4.1. View booking details

**File:** `tests/booking-details.spec.ts`

**Steps:**
  1. Open My Bookings.
    - expect: Existing bookings are listed with relevant event and booking information.
    - expect: View Details and Cancel Booking actions are available.
  2. Select View Details for a booking.
    - expect: The booking detail route opens.
    - expect: Event, attendee, quantity, price, and status information are displayed where available.
  3. Use navigation to return to My Bookings.
    - expect: The booking list remains accessible.

#### 4.2. Cancel an individual booking

**File:** `tests/cancel-booking.spec.ts`

**Steps:**
  1. Open My Bookings and identify one existing booking.
    - expect: The target booking and Cancel Booking button are visible.
  2. Cancel the booking and complete any confirmation prompt.
    - expect: The booking is removed or marked cancelled.
    - expect: The booking list refreshes to reflect the status.
  3. Reload the page.
    - expect: The cancelled or removed booking remains consistent after reload.
    - expect: Canceled state is not duplicated as an active booking.

#### 4.3. Clear all bookings

**File:** `tests/clear-bookings.spec.ts`

**Steps:**
  1. Open My Bookings with at least one booking.
    - expect: The "Clear all bookings" control is visible.
    - expect: The instruction describes the clean-test-data purpose.
  2. Activate Clear all bookings and complete any confirmation prompt.
    - expect: All active booking entries are removed.
    - expect: A suitable empty-state or no-bookings message is shown.
  3. Reload My Bookings.
    - expect: The cleared state persists.
    - expect: The user can start a new booking afterward.

### 5. Authentication

**Seed:** `tests/seed.spec.ts`

#### 5.1. Logout and protect authenticated views

**File:** `tests/logout.spec.ts`

**Steps:**
  1. From the authenticated home page, select Logout.
    - expect: The user is signed out.
    - expect: The authenticated email and Logout control are no longer shown.
    - expect: The user is redirected to the login or public home route.
  2. Navigate directly to My Bookings or event administration.
    - expect: Protected access redirects to login or displays an authorization message.
    - expect: The application does not expose booking or admin data to the logged-out session.

#### 5.2. Invalid login credentials

**File:** `tests/login-invalid.spec.ts`

**Steps:**
  1. Open `/login` and submit invalid credentials.
    - expect: The login form remains visible.
    - expect: An invalid-email-or-password error is displayed.
    - expect: The authenticated header and protected pages remain unavailable.

#### 5.3. Valid login credentials

**File:** `tests/login-valid.spec.ts`

**Steps:**
  1. Open `/login` and submit valid credentials from environment configuration.
    - expect: The user is redirected to the EventHub application.
    - expect: The user email appears in the header.
    - expect: The page title remains "EventHub — Discover & Book Events".

### 6. Registration

**Seed:** `tests/seed.spec.ts`

#### 6.1. Registration required-field validation

**File:** `tests/register-validation.spec.ts`

**Steps:**
  1. Open `/register` and submit with empty fields.
    - expect: Inline errors for a valid email and required password are visible.
    - expect: No account is created.

#### 6.2. Successful registration with API response mocked

**File:** `tests/register-success.spec.ts`

**Steps:**
  1. Mock the registration API response as successful.
    - expect: The API mock is installed before form submission.
  2. Submit the registration form with valid credentials.
    - expect: The application navigates to the EventHub title page.
    - expect: A success flow or authenticated state is displayed.

#### 6.3. Registration duplicate-email error with API mock

**File:** `tests/register-duplicate.spec.ts`

**Steps:**
  1. Mock the registration API to return an email-already-exists error.
    - expect: The mock is active before submission.
  2. Submit the registration form.
    - expect: The email-already-exists error is visible.
    - expect: The application does not navigate to the authenticated home page.

### 7. Admin Event Management

**Seed:** `tests/seed.spec.ts`

#### 7.1. Validate required event fields

**File:** `tests/admin-event-validation.spec.ts`

**Steps:**
  1. Open `/admin/events`.
    - expect: The New Event form is visible.
    - expect: The All Events table displays existing events or an empty state.
  2. Submit the form with all required fields empty.
    - expect: Required-field validation is shown for Title, Category, City, Venue, Event Date & Time, Price, and Total Seats.
    - expect: No row is added to All Events.

#### 7.2. Add a valid event

**File:** `tests/admin-add-event.spec.ts`

**Steps:**
  1. Open `/admin/events` and enter valid title, category, city, venue, date/time, price, seats, and optional image URL.
    - expect: All fields accept valid input.
    - expect: No validation errors remain.
  2. Select Add Event.
    - expect: The event is added to All Events.
    - expect: The new event appears in the Events listing.
    - expect: The event fields and price/seat values match the submitted data.

#### 7.3. Verify six-event retention limit behavior

**File:** `tests/admin-event-limit.spec.ts`

**Steps:**
  1. Start with no more than six events and open `/admin/events`.
    - expect: The limit message states that up to six events are supported.
  2. Add events until the limit is exceeded.
    - expect: The newest event remains visible.
    - expect: The oldest event is replaced according to the documented limit.
    - expect: The All Events table never exceeds six rows.

#### 7.4. Featured event read-only protection

**File:** `tests/admin-featured-readonly.spec.ts`

**Steps:**
  1. Open `/admin/events` and locate Dilli Diwali Mela, Hollywood Monsoon Night, or World Tech Summit.
    - expect: Featured seed events are marked Read-only.
    - expect: Edit and delete actions are unavailable for these protected rows.
  2. Add a non-featured event and inspect its row.
    - expect: User-created event actions are available or follow the application's supported edit/delete behavior.
    - expect: Featured read-only events remain unchanged.
