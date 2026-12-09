# HealthMate – Personal Health & Wellness Tracker

## 1. Cover Page

**University Name:** [STUDENT TO COMPLETE]  
**Degree Programme:** [STUDENT TO COMPLETE]  
**Module Name:** [STUDENT TO COMPLETE]  
**Module Code:** [STUDENT TO COMPLETE]  
**Coursework Title:** Technical Development and Documentation Report  
**Application Name:** HealthMate – Personal Health & Wellness Tracker  
**Student Name:** [STUDENT TO COMPLETE]  
**Student ID:** [STUDENT TO COMPLETE]  
**Lecturer Name:** [STUDENT TO COMPLETE]  
**Submission Date:** [STUDENT TO COMPLETE]

---

# 2. Table of Contents

- [1. Cover Page](#1-cover-page)
- [2. Table of Contents](#2-table-of-contents)
- [3. Project Overview](#3-project-overview)
  - [3.1 Introduction](#31-introduction)
  - [3.2 Background of the Project](#32-background-of-the-project)
  - [3.3 Problem Statement](#33-problem-statement)
  - [3.4 Proposed Solution](#34-proposed-solution)
  - [3.5 Project Aim](#35-project-aim)
  - [3.6 Project Objectives](#36-project-objectives)
  - [3.7 Scope of the Application](#37-scope-of-the-application)
  - [3.8 Target Users](#38-target-users)
  - [3.9 Development Technologies](#39-development-technologies)
  - [3.10 Project Benefits](#310-project-benefits)
- [4. Application Features](#4-application-features)
  - [4.1 Dashboard](#41-dashboard)
  - [4.2 Daily Health Record Management](#42-daily-health-record-management)
  - [4.3 Record History](#43-record-history)
  - [4.4 Search and Filtering](#44-search-and-filtering)
  - [4.5 Update and Delete Functions](#45-update-and-delete-functions)
  - [4.6 Form Validation](#46-form-validation)
  - [4.7 Additional Features](#47-additional-features)
- [5. Application Architecture](#5-application-architecture)
  - [5.1 Architecture Overview](#51-architecture-overview)
  - [5.2 Architecture Pattern](#52-architecture-pattern)
  - [5.3 Project Folder Structure](#53-project-folder-structure)
  - [5.4 Separation of Responsibilities](#54-separation-of-responsibilities)
  - [5.5 State Management](#55-state-management)
  - [5.6 Application Data Flow](#56-application-data-flow)
  - [5.7 Communication and Navigation](#57-communication-and-navigation)
- [6. Database Design](#6-database-design)
  - [6.1 Database Overview](#61-database-overview)
  - [6.2 Database Technology and Configuration](#62-database-technology-and-configuration)
  - [6.3 Database Initialization](#63-database-initialization)
  - [6.4 Table Structure](#64-table-structure)
  - [6.5 Database Operations](#65-database-operations)
  - [6.6 Data Persistence](#66-data-persistence)
- [7. CRUD Implementation](#7-crud-implementation)
- [8. Used Libraries and Packages](#8-used-libraries-and-packages)
- [9. UI/UX Design and Screenshots](#9-uiux-design-and-screenshots)
- [10. Software Testing](#10-software-testing)
- [11. Issues and Fixes](#11-issues-and-fixes)
- [12. Git Version Control](#12-git-version-control)
- [13. Conclusion](#13-conclusion)
- [14. References](#14-references)

---

# 3. Project Overview

## 3.1 Introduction

HealthMate is a cross-platform mobile application developed with React Native and Expo. It provides a local personal health record for daily steps, calories burned and water intake. The application is designed around a small, focused workflow: a user opens the dashboard to review today's totals, opens the records screen to review or filter historical entries, and uses one shared add/edit form to maintain data.

The implementation is a native mobile experience that can be launched by Expo on Android, iOS or web. It does not require a remote backend or account; the current data is stored on the device by an SQLite database. This approach makes the application suitable for individual, private, offline-oriented coursework use.

## 3.2 Background of the Project

Users commonly need to record and review multiple wellness measures. However, separate check-ins for steps, calories and water can become disconnected. HealthMate addresses this by representing the three measurements as a single daily record. Seed data is used when the database is first created, making the interface visible and testable immediately. A persistent local database preserves the records after application restarts.

## 3.3 Problem Statement

The project addresses the difficulty of maintaining simple, structured health observations without relying on a remote service. Requirements reflected by the implementation include:

- recording three independent measurements on a selected date;
- preventing malformed or unreasonable numerical input;
- aggregating the measurements recorded for the current date;
- reviewing records in newest-first order;
- locating records by exact date;
- correcting or deleting incorrect records;
- providing useful feedback when database or startup operations fail.

## 3.4 Proposed Solution

HealthMate uses Expo SQLite for persistence, Zustand for reactive application state, React Navigation for screens and React Native Paper for UI components. A repository module isolates SQL. A Zustand store acts as the application coordination layer and reloads records after create, update or delete operations. Shared utility modules perform date formatting and validation.

## 3.5 Project Aim

The aim of HealthMate is to deliver a usable mobile health-tracking application that demonstrates persistent CRUD operations, validated form handling, state management and clear mobile navigation.

## 3.6 Project Objectives

1. Initialise a local SQLite database and a `health_records` table.
2. Display the sum of the current day's steps, calories and water.
3. Allow a user to create a record for a valid, non-future date.
4. Present records in date-descending order.
5. Filter records by an exact date.
6. Edit and delete existing records with appropriate confirmation.
7. Reject empty, fractional, negative or over-limit measurements.
8. Refresh dashboard and list views after data changes.
9. Use reusable components for summary cards and record items.
10. Present database, loading and operation errors in a recoverable interface.

## 3.7 Scope of the Application

The implemented scope consists of local health-record management. It includes only the following fields: date, steps, calories and water. It has no authentication, cloud synchronisation, wearable-device integration, historical charting, user profiles, goal-setting or medical recommendations. A record may contain zero values, and multiple records can exist for the same date; dashboard totals are therefore sums of all matching rows.

## 3.8 Target Users

The primary users are individuals who want to enter or review basic daily activity data manually. Suitable use cases include:

- recording a workout's steps and calories;
- monitoring manually entered water intake;
- comparing entries across several days;
- maintaining a small local record for educational or personal use;
- correcting records entered with incorrect values.

## 3.9 Development Technologies

| Technology | Role in HealthMate |
|---|---|
| React 19.3.0 | Component-based UI |
| React Native 0.88.1 | Native mobile UI and platform APIs |
| Expo 58.0.26 | Build, runtime and package integration |
| Expo SQLite 58.0.18 | Persistent local database |
| React Navigation 7 | Bottom tabs and native stack navigation |
| React Native Paper 5.15.5 | Material Design components |
| Zustand 5.1.0 | Central application state |
| JavaScript | Application implementation |
| Node.js test runner | Validation unit tests |

## 3.10 Project Benefits

HealthMate demonstrates a complete mobile software workflow within a small domain. It organises multiple health values in one persisted entity and gives users immediate feedback through the dashboard. State and database responsibilities are separated, and utility functions centralise date and validation rules. The local database requires no external server, while the repository pattern limits direct SQL use to one module.

---

# 4. Application Features

## 4.1 Dashboard

### Purpose
The Dashboard presents a summary of the three health measures for the current local date.

### How it works
`DashboardScreen` reads `todayTotals` from the Zustand store. The store calls `getTotalsForDate(getTodayString())`, and the repository uses `SUM()` and `COALESCE(..., 0)` for the matching date. Three `SummaryCard` components display the totals with green, red and blue accents.

### User interaction
The user sees the current date and may tap **Add a record** to open the shared form. If loading fails, the dashboard displays an error and a retry button.

## 4.2 Daily Health Record Management

The application represents a record as date, steps, calories and water:

| Field | Example |
|---|---|
| Date | 2026-12-09 |
| Steps | 7850 |
| Calories burned | 420 |
| Water intake | 2000 |

The add/edit form supports date selection, numeric text entry and save/update actions. Its initial date is today's date when adding. In edit mode, the form is pre-populated with the selected record.

## 4.3 Steps Tracking Records

Steps are entered as a whole number and are limited to 100,000. The form label and numeric keyboard guide the user; validation rejects missing values, decimals, letters and negative signs. Stored steps are integers and are retrieved as numbers.

## 4.4 Calories Burned Records

Calories are entered in kilocalories. They must be whole, non-negative values no greater than 10,000. On record cards, calories are presented as a whole number followed by `kcal`.

## 4.5 Water Intake Records

Water is entered in millilitres. It must be a whole, non-negative value no greater than 10,000 ml. The use of millilitres is explicit in the form label and record display.

## 4.6 Record History

The Records tab uses a `FlatList` to display every saved record by default. Query ordering is by date descending and then record ID descending. This means that the most recent date appears first and newer records inserted for the same date appear before older records.

## 4.7 Search and Filtering

The record list provides a date picker. Selecting a date sets `searchDate` in Zustand and calls `getRecordsByDate(date)`. The repository returns only rows whose exact date text matches. An icon button clears the filter and restores all records.

## 4.8 Update and Delete Functions

Each record card contains an edit icon and a delete icon. Edit navigation passes the complete record to `AddEditRecordScreen`. Delete first opens an alert with the date and destructive/cancel choices.

| Function | Interface behaviour |
|---|---|
| Add | Floating action button or dashboard button opens an empty form |
| Edit | Pencil button passes the record to a pre-populated form |
| Delete | Delete button asks for confirmation, then removes the row |

## 4.9 Form Validation

Validation is handled in `src/utils/validation.js` and runs before a database action:

- date must follow `YYYY-MM-DD` exactly and be a real calendar date;
- date cannot be in the future;
- steps, calories and water must be non-empty;
- only digits are accepted;
- steps cannot exceed 100,000;
- calories cannot exceed 10,000;
- water cannot exceed 10,000;
- zero is accepted.

Field errors are removed as the relevant value changes, while successful save operations display a confirmation alert.

## 4.10 Additional Features

Additional implementation features include startup retry, loading indicators, database seeding, confirmation alerts, field-specific icons, accessibility labels and responsive card layouts. Startup failure renders a full-screen error with a retry button. Store actions prevent stale load requests from replacing newer state by tracking `latestLoadRequest`.

---

# 5. Application Architecture

## 5.1 Architecture Overview

HealthMate uses a modular React Native architecture with presentation, state coordination, repository, model, database and utility layers. The source code has no server component or remote API. The architecture is closest to a **Model-View-ViewModel (MVVM)-inspired implementation**: React screens are Views, the Zustand store is the ViewModel-like coordinator, the model and repository represent data concerns, and Expo SQLite is the persistence source.

```mermaid
flowchart TB
    U[User]
    subgraph UI[Presentation Layer]
        DS[DashboardScreen]
        RS[RecordListScreen]
        AES[AddEditRecordScreen]
        SC[SummaryCard]
        RI[RecordItem]
    end
    subgraph STATE[Application State]
        ZS[Zustand Health Store]
    end
    subgraph DOMAIN[Domain and Data Access]
        HR[healthRepository]
        HM[HealthRecord Model]
        VAL[Validation and Date Utilities]
    end
    subgraph DB[Persistence]
        SQL[Expo SQLite]
        TABLE[(health_records)]
    end

    U --> DS
    U --> RS
    U --> AES
    DS --> ZS
    RS --> ZS
    AES --> ZS
    ZS --> HR
    HR --> HM
    AES --> VAL
    HR --> SQL
    SQL --> TABLE
```

**Figure 1 – Overall HealthMate application architecture**

## 5.2 Architecture Pattern

The project does not implement a formal framework-specific MVC or MVVM library. It follows a pragmatic separation:

- **Views:** files in `src/screens` and reusable components;
- **State coordination:** `src/store/useHealthStore.js`;
- **Data access:** `src/repositories/healthRepository.js`;
- **Entity/model:** `src/models/HealthRecord.js`;
- **Persistence:** `src/database/database.js`;
- **Cross-cutting helpers:** `src/utils`;
- **Visual consistency:** `src/theme/theme.js`.

## 5.3 Project Folder Structure

| Path | Responsibility |
|---|---|
| `App.js` | Database startup, providers and navigation |
| `index.js` | Expo root registration |
| `src/screens` | Main application screens |
| `src/components` | Reusable dashboard and record UI components |
| `src/store` | Zustand state and actions |
| `src/repositories` | SQL operations |
| `src/models` | Record construction and row conversion |
| `src/database` | SQLite connection and table initialization |
| `src/utils` | Dates and validation |
| `src/theme` | Shared colours and React Native Paper theme |
| `assets` | Icons and Expo assets |
| `tests` | Node.js validation tests |

## 5.4 Separation of Responsibilities

Screens do not execute SQL. SQL statements are contained in `healthRepository.js`, and screens interact with repository functions indirectly through Zustand actions. The model converts text form or database values into a JavaScript record object. Validation is independent of navigation and database code. This separation makes UI code less dependent on persistence details and centralises CRUD SQL.

## 5.5 State Management

Zustand manages `records`, `todayTotals`, `searchDate`, `loading` and `error`. Components subscribe only to required selectors. For example, the dashboard subscribes to totals, loading and error values, while the list subscribes to records and filter state.

After CRUD operations, the store calls `loadData()` so its UI state reflects the database. The load request counter prevents an older asynchronous load from overwriting a newer one.

## 5.6 Application Data Flow

```mermaid
sequenceDiagram
    actor User
    participant Screen
    participant Store
    participant Repository
    participant SQLite

    User->>Screen: Enter record and press Save
    Screen->>Screen: validateRecord()
    alt Validation fails
        Screen-->>User: Display field errors
    else Validation succeeds
        Screen->>Store: addRecord(record)
        Store->>Repository: insertRecord(record)
        Repository->>SQLite: INSERT health_records
        SQLite-->>Repository: Result
        Repository-->>Store: Success
        Store->>Repository: loadData()
        Repository->>SQLite: SELECT records and totals
        SQLite-->>Repository: Rows
        Repository-->>Store: Records and totals
        Store-->>Screen: Reactive state update
        Screen-->>User: Success alert
    end
```

**Figure 2 – Application create and refresh data flow**

## 5.7 Communication and Navigation

```mermaid
flowchart LR
    APP[App Root]
    NAV[NavigationContainer]
    STACK[Native Stack Navigator]
    TABS[Bottom Tab Navigator]
    DASH[Dashboard]
    LIST[Records]
    FORM[AddEditRecord]

    APP --> NAV
    NAV --> STACK
    STACK --> TABS
    TABS --> DASH
    TABS --> LIST
    STACK --> FORM
    DASH -->|navigate AddEditRecord| FORM
    LIST -->|navigate AddEditRecord| FORM
    FORM -->|goBack| DASH
    FORM -->|goBack| LIST
```

**Figure 3 – HealthMate navigation flow**

The bottom tab navigator contains Dashboard and Records. An outer native stack navigator hosts the tab navigator and `AddEditRecord`; this allows the form to appear above the tab interface. Editing passes `route.params.record`, while adding provides no record parameter.

---

# 6. Database Design

## 6.1 Database Overview

HealthMate uses an embedded SQLite database named `healthmate.db`. SQLite is accessed through `expo-sqlite` using asynchronous database APIs such as `openDatabaseAsync`, `execAsync`, `runAsync`, `getAllAsync`, `getFirstAsync` and `withTransactionAsync`.

The database is persistent on the device. It is independent of the React component lifecycle, and existing rows remain after a screen change or application restart. The database is created and seeded at application startup.

## 6.2 Database Technology and Configuration

The SQLite connection is memoised in `database.js`:

```javascript
let dbPromise = null;

export async function getDb() {
  if (dbPromise === null) {
    dbPromise = SQLite.openDatabaseAsync('healthmate.db');
  }
  try {
    return await dbPromise;
  } catch (error) {
    dbPromise = null;
    throw error;
  }
}
```

Opening once and caching the promise avoids repeated database opens. If opening fails, `dbPromise` is cleared so a later operation can attempt again.

## 6.3 Database Initialization

Startup calls `initDatabase()` and then `loadData()`. Initialization is also memoised so concurrent or repeated calls share the same setup promise:

```javascript
await database.execAsync(`
  CREATE TABLE IF NOT EXISTS health_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL,
    steps INTEGER NOT NULL,
    calories INTEGER NOT NULL,
    water INTEGER NOT NULL
  );
`);
```

The source table definition uses `NOT NULL`. The report snippet below preserves the implementation exactly except that the source has `date TEXT NOT NULL`. A transaction checks whether the table is empty and inserts seven sample rows if necessary. These rows cover today and the preceding six days.

```javascript
await database.withTransactionAsync(async () => {
  const row = await database.getFirstAsync(
    'SELECT COUNT(*) AS count FROM health_records'
  );
  if (row.count === 0) {
    await insertDummyData(database);
  }
});
```

## 6.4 Table Structure

### Database Schema Table

| Field | SQLite Type | Constraints | Meaning |
|---|---|---|---|
| `id` | INTEGER | PRIMARY KEY, AUTOINCREMENT | Unique record identifier |
| `date` | TEXT | NOT NULL | Local date in `YYYY-MM-DD` format |
| `steps` | INTEGER | NOT NULL | Number of steps for the record |
| `calories` | INTEGER | NOT NULL | Calories burned in kcal |
| `water` | INTEGER | NOT NULL | Water consumed in ml |

### Field explanations

- **id:** SQLite generates the value from an auto-incrementing integer primary key.
- **date:** The text format sorts chronologically and supports exact date filters.
- **steps:** JavaScript creates a number with `Number(steps)` before persistence.
- **calories:** Stored as an integer representing kilocalories.
- **water:** Stored as an integer representing millilitres.

The database enforces non-null values but not range limits. Range checks are enforced by the application validation module before records reach SQLite.

### Mermaid ER Diagram

```mermaid
erDiagram
    HEALTH_RECORDS {
        INTEGER id PK "AUTOINCREMENT"
        TEXT date "NOT NULL"
        INTEGER steps "NOT NULL"
        INTEGER calories "NOT NULL"
        INTEGER water "NOT NULL"
    }
```

**Figure 4 – HealthMate database entity relationship diagram**

## 6.5 Database Operations

The repository provides all CRUD statements:

| Operation | Repository function | SQL behaviour |
|---|---|---|
| Create | `insertRecord` | INSERT parameters for date, steps, calories and water |
| Read all | `getAllRecords` | SELECT all rows ordered by date and ID descending |
| Search | `getRecordsByDate` | SELECT exact-date rows |
| Dashboard totals | `getTotalsForDate` | SUM each column with COALESCE |
| Update | `updateRecord` | UPDATE a row by ID |
| Delete | `deleteRecord` | DELETE a row by ID |

Parameter placeholders prevent direct concatenation of user-provided values into SQL.

```mermaid
flowchart TD
    A[Store action] --> B{Operation}
    B -->|Create| C[INSERT with parameters]
    B -->|Read| D[SELECT with optional date filter]
    B -->|Update| E[UPDATE WHERE id]
    B -->|Delete| F[DELETE WHERE id]
    C --> G[(health_records)]
    D --> G
    E --> G
    F --> G
    G --> H[Rows or changes count]
    H --> I[Map row model or verify result]
    I --> J[Reload store state]
```

**Figure 5 – Database operation flow**

## 6.6 Data Persistence

The database remains available across restarts but is local to the selected Expo/SQLite environment. Clearing application data or uninstalling the application can remove it, because no backup or remote synchronisation is implemented. Web, Android and iOS builds may use platform-specific SQLite storage locations managed by Expo; the application code does not specify or manage an external file path.

---

# 7. CRUD Implementation

## 7.1 Create

**Workflow:** The Dashboard or Records screen navigates to `AddEditRecord` with no record parameter. The form initially uses today's date and empty numeric fields. `handleSave()` calls `validateRecord()`. If valid, `createHealthRecord()` constructs a record with `id: null`, and the Zustand `addRecord()` action invokes `insertRecord()`.

Relevant source: `AddEditRecordScreen.js`, `useHealthStore.js`, `healthRepository.js`, `HealthRecord.js`.

```javascript
const record = createHealthRecord({
  id: isEditing ? existingRecord.id : null,
  date,
  steps,
  calories,
  water,
});
```

```javascript
await db.runAsync(
  'INSERT INTO health_records (date, steps, calories, water) VALUES (?, ?, ?, ?)',
  [record.date, record.steps, record.calories, record.water]
);
```

After insertion, `loadData()` reloads all filtered or unfiltered records and today's totals. The UI then displays an alert and navigates back.

## 7.2 Read

**Workflow:** Startup calls `initDatabase()` and `loadData()`. `loadData()` checks `searchDate`; if set, it calls `getRecordsByDate()`, otherwise `getAllRecords()`. It also calculates today's totals.

```javascript
const rows = await db.getAllAsync(
  'SELECT * FROM health_records ORDER BY date DESC, id DESC'
);
return rows.map(fromRow);
```

`fromRow()` uses `createHealthRecord()` to produce application objects. The Zustand `records` array is passed to `FlatList`, while `todayTotals` is passed to `SummaryCard`.

## 7.3 Update

**Workflow:** The edit icon opens `AddEditRecord` and supplies the selected record in route parameters. The form pre-populates date and measurement values. Validation runs again before saving. The store calls `editRecord()`, which invokes `updateRecord()`.

```javascript
const result = await db.runAsync(
  'UPDATE health_records SET date = ?, steps = ?, calories = ?, water = ? WHERE id = ?',
  [record.date, record.steps, record.calories, record.water, record.id]
);
if (result.changes !== 1) {
  throw new Error(`Could not find health record ${record.id} to update.`);
}
```

The UI reloads and shows **Record updated**. If no row is changed, the repository throws an error and the store reports that updating failed.

## 7.4 Delete

**Workflow:** The delete icon calls `confirmDelete()`, which opens an alert. After the user presses Delete, `removeRecord(id)` calls `deleteRecord()`. The repository verifies that exactly one row changed.

```javascript
const result = await db.runAsync(
  'DELETE FROM health_records WHERE id = ?',
  [id]
);
if (result.changes !== 1) {
  throw new Error(`Could not find health record ${id} to delete.`);
}
```

Successful deletion triggers a data reload, after which `FlatList` removes the card or shows the empty-state text.

### CRUD Summary

| Operation | UI entry point | Store action | Repository function | Validation and error handling |
|---|---|---|---|---|
| Create | Dashboard Add button or Records FAB | `addRecord` | `insertRecord` | Shared field validation; store save error |
| Read | App startup and Records tab | `loadData` | `getAllRecords`, `getRecordsByDate`, `getTotalsForDate` | Loading/error state and retry |
| Update | Record pencil icon | `editRecord` | `updateRecord` | Shared validation; row-change check |
| Delete | Record delete icon | `removeRecord` | `deleteRecord` | Confirmation alert; row-change check |

---

# 8. Used Libraries and Packages

## 8.1 Package Summary

| Package | Version | Purpose | Evidence of use |
|---|---|---|---|
| expo | ~58.0.26 | Expo application runtime and tooling | Entry registration and app configuration |
| expo-sqlite | ~58.0.18 | Async SQLite storage | Database initialization and repository |
| react | 19.3.0 | Component model and hooks | Screens and components |
| react-native | 0.88.1 | Native UI components | Views, StyleSheet, FlatList, Alert |
| react-native-paper | 5.15.5 | Material UI components and theme | Buttons, cards, text inputs, FAB |
| @react-navigation/native | ^7.5.2 | Navigation container | `NavigationContainer` |
| @react-navigation/native-stack | ^7.21.1 | Stack navigation | Add/edit route |
| @react-navigation/bottom-tabs | ^7.22.0 | Bottom tab navigation | Dashboard and Records |
| zustand | ^5.1.0 | Global application state | Health data store |
| @expo/vector-icons | ^15.0.2 | Icons | Navigation and measurement cards |
| @react-native-community/datetimepicker | 9.2.1 | Native date picker | Form and search dates |
| expo-status-bar | ~58.0.5 | Status-bar API | Light status bar |
| expo-font | ~58.0.12 | Configured Expo font plugin | App configuration |

The package versions above are declared by `package.json`. Exact transitive package versions may be recorded in `package-lock.json`.

## 8.2 Library Rationale

**Expo SQLite** provides the local database feature without a remote service. **Zustand** offers lightweight subscriptions and avoids boilerplate that would accompany some larger state-management frameworks. **React Navigation** separates top-level tabs from the add/edit stack route. **React Native Paper** supplies accessible, consistent components while project theme values remain centralised. **DateTimePicker** presents a platform-native date-selection interface. **Expo Vector Icons** supplies Ionicons and Paper-compatible icon names.

---

# 9. UI/UX Design and Screenshots

## 9.1 UI Design Overview

The UI uses a light Material Design theme, a teal primary colour and a high-contrast grey content background. Large cards and 48-pixel minimum button content heights provide a clear touch target. Three health categories are distinguished consistently: green for steps, red for calories and blue for water.

## 9.2 Design Principles

- **Consistency:** one theme, shared card style and repeated icon meanings;
- **Immediate feedback:** loading indicators and field-specific errors;
- **Safe actions:** delete confirmation;
- **Clear hierarchy:** headline, date, summary cards and primary action;
- **Local operation:** no account or network is required;
- **Task visibility:** edit and delete controls remain visible in each record card.

## 9.3 Colour Scheme

| Usage | Hex |
|---|---|
| Primary/teal | `#00796B` |
| Background | `#F2F4F5` |
| Card/surface | `#FFFFFF` |
| Text | `#212121` |
| Secondary text | `#757575` |
| Error | `#D32F2F` |
| Steps | `#43A047` |
| Calories | `#E53935` |
| Water | `#1E88E5` |

## 9.4 Typography

The application uses React Native Paper variants. `headlineMedium` presents the dashboard heading, `headlineSmall` presents large card values and `bodyMedium`/`bodySmall` present supporting text and validation feedback. Paper's typography is based on MD3 Light Theme. The implementation does not register custom font families.

## 9.5 Icons and Components

Ionicons and Paper icons communicate functionality. The dashboard uses walk, flame and water symbols. Record cards use pencil and delete icons. Calendar, save and close-circle icons describe date and form actions. Reusable components are `SummaryCard` and `RecordItem`.

## 9.6 Navigation Structure

The bottom tab bar is primary navigation. Dashboard and Records are separated into tabs. The add/edit form is a stack route above both tabs, and `goBack()` returns the user to the route that opened it.

## 9.7 Responsive Design

Dashboard content uses `ScrollView`, so it can accommodate smaller screens or text scaling. The record list uses `FlatList` for efficient scrolling. The record values row, search row and card headers use flex layouts. The FAB remains anchored near the bottom-right of the records screen.

## 9.8 Accessibility Considerations

The implementation defines `accessibilityLabel` values for the Records FAB, clear-filter icon and edit/delete icon buttons. Native buttons, inputs and alerts provide platform interaction behaviour. One remaining accessibility improvement would be broader labels and testing at enlarged font settings.

## 9.9 User Interaction

Loading states indicate pending database work. Inline field errors identify incorrect input. Confirmation prevents accidental deletion. The save button is disabled and shows loading during asynchronous saving to prevent duplicate submissions.

## 9.10 Screenshot Placeholders

[INSERT SCREENSHOT: Dashboard Screen]

**Caption: Figure 6 – HealthMate Dashboard Interface**

[INSERT SCREENSHOT: Add Health Record Screen]

**Caption: Figure 7 – HealthMate Add Record Interface**

[INSERT SCREENSHOT: Edit Health Record Screen]

**Caption: Figure 8 – HealthMate Edit Record Interface**

[INSERT SCREENSHOT: Health Record List Screen]

**Caption: Figure 9 – HealthMate Record History Interface**

[INSERT SCREENSHOT: Search/Filter Interface]

**Caption: Figure 10 – HealthMate Date Filter Interface**

[INSERT SCREENSHOT: Validation Error State]

**Caption: Figure 11 – HealthMate Form Validation Feedback**

[INSERT SCREENSHOT: Delete Confirmation Alert]

**Caption: Figure 12 – HealthMate Delete Confirmation**

---

# 10. Software Testing

The project includes a Node.js test file for validation and date behaviour. Test execution is defined by `npm test`. The actual test result should be recorded only after running it. The values below are test cases rather than claims that testing has already occurred.

| Test Case ID | Test Scenario | Test Description | Input / Test Data | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|
| TC-01 | Application Launch | Initialise the SQLite database and load the first screen | Launch on Android/iOS/expo web | Database opens, table is created or found, seed data is added if empty, dashboard appears | [TO BE COMPLETED AFTER TESTING] | [PENDING] |
| TC-02 | Add New Health Record | Open add form and submit valid data | Date today, steps 7850, calories 420, water 2000 | Record is created, store reloads, success alert appears and form closes | [TO BE COMPLETED AFTER TESTING] | [PENDING] |
| TC-03 | Valid Input Submission | Submit boundary-valid values | Steps 0, calories 0, water 0 | Validation accepts zero values and database receives valid integers | [TO BE COMPLETED AFTER TESTING] | [PENDING] |
| TC-04 | Empty Field Validation | Leave all or one measurement blank | Steps = empty, calories = 420, water = 2000 | Steps required error appears and save stops | [TO BE COMPLETED AFTER TESTING] | [PENDING] |
| TC-05 | Invalid Input Validation | Enter malformed or over-limit values | Steps 1.5, calories -1, water 10001 | Fraction, negative and over-limit errors appear | [TO BE COMPLETED AFTER TESTING] | [PENDING] |
| TC-06 | View Saved Records | Open Records after data has been saved | Existing seed or test records | Records appear newest date first and display date plus measurements | [TO BE COMPLETED AFTER TESTING] | [PENDING] |
| TC-07 | Update Existing Record | Edit a record and save a changed value | Change steps to 9000 | Existing row is updated once, dashboard/list reload and success alert appears | [TO BE COMPLETED AFTER TESTING] | [PENDING] |
| TC-08 | Delete Existing Record | Select delete and confirm | Choose a known record | Confirmation appears; confirmed deletion removes one row and refreshes list | [TO BE COMPLETED AFTER TESTING] | [PENDING] |
| TC-09 | Search Records by Date | Pick an exact date | Seed date or date of test record | Only matching records are shown; clearing returns all records | [TO BE COMPLETED AFTER TESTING] | [PENDING] |
| TC-10 | Dashboard Summary Calculation | Add multiple records for today's date | Today: 1000+2000 steps, 100+150 calories, 500+700 ml | Dashboard shows 3000 steps, 250 kcal and 1200 ml | [TO BE COMPLETED AFTER TESTING] | [PENDING] |

## 10.1 Testing Approach

The existing unit tests cover invalid dates, leap days, future dates and numeric limits. User-interface, database and navigation behaviour require manual or instrumented integration testing. A practical test environment should include:

- Device/platform: [STUDENT TO COMPLETE]
- Expo or React Native version: [STUDENT TO COMPLETE]
- Operating system: [STUDENT TO COMPLETE]
- Database environment: [STUDENT TO COMPLETE]
- Testing date: [STUDENT TO COMPLETE]
- Tester: [STUDENT TO COMPLETE]

Each UI test should begin from a known database state or be followed by cleanup. Screenshots or a test log should provide evidence before a status is changed from `[PENDING]` to Passed or Failed.

---

# 11. Issues and Fixes

The following issues are potential practical concerns, not confirmed defects or personal development history.

| Issue ID | Technical Issue | Possible Cause | Recommended Solution | Verification |
|---|---|---|---|---|
| IF-01 | Database table is not created at startup | Expo SQLite plugin unavailable or native setup incomplete | Confirm the plugin configuration, restore dependencies and rerun through Expo; use the startup retry | Observe no startup error and confirm table operations succeed |
| IF-02 | Database seed data appears repeatedly or not at all | Existing database has rows or seeding transaction fails | Keep the count check and inspect transaction failures in logs | Launch from clean storage once, restart, and confirm row count remains stable |
| IF-03 | Values are rejected unexpectedly | Date or numeric format differs from validation rules | Enter exact `YYYY-MM-DD`; use digits only and remain within limits | Unit test `validateRecord` with boundary values |
| IF-04 | A future date cannot be selected | Date picker maximum date is new Date() or validation prevents save | This is intended behaviour; confirm the selected date is not ahead of the device date | Verify no save and future-date error text |
| IF-05 | Dashboard totals are incorrect | Multiple records exist for today or stale state remains | Confirm date string equality and reload store after CRUD | Add two known today rows and compare SQL SUM to dashboard |
| IF-06 | Record list does not refresh | Store reload fails or stale load request wins | Check `loadData`, database errors and `latestLoadRequest`; run a manual reload | Create/update/delete and confirm a changed row appears |
| IF-07 | Search returns no records | Date format or timezone mismatch | Ensure `formatDate` and stored date use local `YYYY-MM-DD` | Compare selected date with exact database date text |
| IF-08 | Edit updates the wrong row | `id` missing or incorrect route parameter | Confirm route passes `existingRecord` and model preserves `id` | Update a known ID and inspect `changes === 1` |
| IF-09 | Delete removes no row | Stale record or already deleted ID | Repository should report the missing row; refresh list | Confirm ID exists before deletion and retry |
| IF-10 | Save can appear to submit twice | A second call before state disables the button | The `savingRef` guard should remain around `handleSave` | Tap rapidly and verify one insert/update |
| IF-11 | Build dependency mismatch | Declared Expo, React Native or plugin versions are incompatible | Use `npx expo install --fix` only after reviewing lockfile and package changes | Run `npm test` and a platform build |
| IF-12 | Native DateTimePicker does not appear | Platform, plugin or package integration issue | Verify package installation and Expo plugin registration, then rebuild a development build if needed | Test on Android and iOS or the supported platform |

Each listed issue requires confirmation against the student's testing evidence.

---

# 12. Git Version Control

## 12.1 Introduction to Git

Git is a distributed version-control system used to record file changes and support collaboration. It maintains object history locally and allows the repository to exchange commits with remotes such as GitHub (Git, 2026).

## 12.2 Repository Structure

The HealthMate workspace is inside a Git repository at the project root. Confirmed project metadata includes:

- branch: `main`;
- remote: `https://github.com/chamathkaliyanagewk-spec/healthmate-.git`;
- recent initial commit identifier: `276904a`.

**GitHub Repository Link:** [INSERT GITHUB REPOSITORY URL]

The remote is confirmed as shown above. The full URL is:

`https://github.com/chamathkaliyanagewk-spec/healthmate-.git`

## 12.3 Development Workflow

A typical workflow is to modify source files, inspect `git diff`, stage specific files, commit with an explanatory message and push to the remote. The repository's `.gitignore` excludes `node_modules`, Expo build output, native generated folders, debug logs and local environment files.

## 12.4 Commit Management

The confirmed repository currently contains at least one commit. [INSERT GIT COMMIT HISTORY SCREENSHOT OR DETAILS] should show the final coursework commit history. Commit messages should describe a coherent change, such as database setup, CRUD implementation or validation tests.

## 12.5 Branch Management

The confirmed active branch is `main`.  
**Branch Information:** [INSERT BRANCH DETAILS]

If feature branches are used, they should be merged back to `main` after verification. Branch names and merge evidence must be recorded only if they exist in GitHub.

## 12.6 GitHub Integration Benefits

GitHub provides remote backup, visible history, issue or pull-request discussion and release traceability. It also makes it possible to compare coursework submissions and document the final source state. A GitHub push does not itself run the application or test the source.

---

# 13. Conclusion

HealthMate is an implemented React Native and Expo mobile application for manually tracking steps, calories burned and water intake. It demonstrates the complete workflow of entering validated data, persisting it in SQLite, displaying totals and history, filtering records and maintaining rows through update and delete operations.

The project achievement is demonstrated by the separation of database, repository, state, model, utility and presentation concerns. The database implementation uses a single `health_records` table with a generated integer primary key and text-based date storage. The seed routine ensures that a new database contains sample records, while transactions provide atomic seeding. Data access is parameterised and update/delete operations verify affected row counts.

Technically, the project demonstrates component development with React and React Native, cross-platform navigation, Material UI usage, asynchronous local database operations, state subscriptions with Zustand and JavaScript utility design. The UI includes cards, tab and stack navigation, date pickers, numeric inputs, loading indicators, validation feedback and confirmation alerts. Reusable `SummaryCard` and `RecordItem` components reduce duplicated presentation logic.

Software engineering practices include separation of SQL and UI concerns, centralised validation, centralised colours, stale-load protection and record-change checking. Existing unit tests demonstrate date and numeric validation behaviour. A complete submission should supplement them with manual or automated launch, CRUD, filtering and dashboard integration tests.

The application has a focused scope and should not be interpreted as a medical system. It does not provide diagnosis, treatment, goals or remote health services. Potential improvements include additional visualisation, per-day goal setting, editable date-range filtering, backup/export, account-based synchronisation, wearable integrations, stronger accessibility testing and automated integration tests.

Overall, HealthMate provides a clear, practical example of a persistent mobile application with a professional separation of responsibilities. Its actual implementation supports local personal health entry and review, while preserving areas for measurable future enhancement.

---

# 14. References

Expo (2026) *Expo Documentation*. Available at: https://docs.expo.dev/ (Accessed: 9 December 2026).

Expo (2026) *Expo SQLite*. Available at: https://docs.expo.dev/versions/latest/sdk/sqlite/ (Accessed: 9 December 2026).

Git (2026) *Git Documentation*. Available at: https://git-scm.com/doc (Accessed: 9 December 2026).

GitHub (2026) *GitHub Documentation*. Available at: https://docs.github.com/ (Accessed: 9 December 2026).

Meta (2026) *React Native Documentation*. Available at: https://reactnative.dev/docs/getting-started (Accessed: 9 December 2026).

React (2026) *React Documentation*. Available at: https://react.dev/ (Accessed: 9 December 2026).

React Navigation (2026) *React Navigation Documentation*. Available at: https://reactnavigation.org/docs/getting-started/ (Accessed: 9 December 2026).

React Native Community (2026) *@react-native-community/datetimepicker*. Available at: https://github.com/react-native-datetimepicker/datetimepicker (Accessed: 9 December 2026).

React Native Paper (2026) *React Native Paper Documentation*. Available at: https://callstack.github.io/react-native-paper/docs/ (Accessed: 9 December 2026).

SQLite (2026) *SQLite Documentation*. Available at: https://www.sqlite.org/docs.html (Accessed: 9 December 2026).

Zustand (2026) *Zustand Documentation*. Available at: https://zustand.docs.pmnd.rs/ (Accessed: 9 December 2026).
