---
lab:
  title: 'Register and trace the server rule'
  description: 'Harbor customer onboarding | Day 3 | Register and trace the server rule'
  level: 300
  duration: 40
  islab: true
  status: 'draft'
  targetDate: null
---

# Register and trace the server rule

Harbor needs the same rule on creation and correction.

In this exercise, you will check both registrations and prove that a valid request reaches the plug-in.

Allow **40 minutes**. Open your private copy of labfiles/starter/day03-evidence.csv. Use one line per checkpoint. Record the actual time, evidence reference and any blocker.

## Prerequisites

Use the assigned Dataverse Dev organisation with the Day 2 app and Harbor Demo Account. The designated registration owner needs approved assembly, step and trace privileges, Power Platform CLI and Plug-in Registration Tool (PRT). Others inspect with the owner. Bring the Lab 6 DLL.

> **Note** Read START.md. Use only your assigned training allocation. Have the environment owner confirm the Dataverse entitlement, app access and permissions listed above. Stop if the environment or caller differs.

## Connect and inventory Dev

One registration set serves the environment. Allow 10 minutes.

> **Connection 1** Open a new PowerShell terminal. Run `pac help` and check the version banner. If the command is unavailable, follow START.md before continuing.

> **Connection 2** Run `pac tool prt`. Wait for the Plugin Registration Tool window. Reuse an open instance if one is already running.

> **Connection 3** Select Create New Connection. Under Deployment Type, choose Office 365. The initial selection can be On-premises.

![The initial Login dialog can default to On-premises. Select Office 365 for this cloud exercise.](Media/deployment.jpg)

> **Connection 4** Select Display list of available organizations. For interactive sign-in, clear Sign in as current user. Leave Show Advanced off. Select Login and use the assigned training identity.

> **Connection 5** If current-user login fails, clear Sign in as current user and select Login again. Complete Microsoft authentication privately. Do not submit sign-in screenshots.

![Recovery after a current-user login error. Office 365 and the organisation list remain selected. The warning is from the previous attempt.](Media/interactive.jpg)

> **Connection 6** Match the organisation suffix to the first part of the Day 2 model-driven app hostname. Select that exact Dev row, then select Login with the mouse. Wait for the assembly list. Stop if the organisation does not match.

1. Open Windows PowerShell. Run `pac help` and then `pac tool prt`. In PRT select **Create New Connection**, **Office 365** and **Display list of available organizations**. Sign in interactively. Select the approved Dev organisation and match its URL to the model-driven app. Stop on a mismatch.

2. In a browser, open **https://make.powerapps.com**, use the environment selector and choose the assigned Dev. In **Solutions**, open **Customer Onboarding Extension**. Compare the active app origin with the exact URL on the instructor allocation. A similar display name is insufficient.

3. Expand the assemblies and search for `Onboarding.Day3`. If present, inspect the type, version and steps with the owner. Do not add a second copy. If different, stop for owner review.

4. Only on a clean registration, the owner selects **Register > Register New Assembly**. Select **…** and browse to `C:\CRM34\labfiles\code\Onboarding.Day3\bin\Release\net462\Onboarding.Day3.dll`. Select ValidateFollowUp, **Sandbox**, **Database** and **Register Selected Plugins**. Do not load the SDK dependency DLL.

   ![Select the ellipsis beside the location. Choose the signed DLL and check Sandbox and Database. If the type list stays empty, select Load Assembly.](Media/assembly.jpg)

   Select the ellipsis beside the location. Choose the signed DLL and check Sandbox and Database. If the type list stays empty, select Load Assembly.

   ![Dev confirmed one assembly, one plug-in and zero errors. Select OK. If Onboarding.Day3 already exists, expand it and inspect its steps. Skip registration of the assembly.](Media/receipt.jpg)

   Dev confirmed one assembly, one plug-in and zero errors. Select OK. If Onboarding.Day3 already exists, expand it and inspect its steps. Skip registration of the assembly.

> **You should see** one assembly containing the public type. If connection or registration fails, record the identity and error and switch to observation.

## Bind Create and Update

The update filter controls invocation. The image supplies prior values. Allow 18 minutes.

1. In PRT expand the assembly and select **Onboarding.Day3.ValidateFollowUp**. Check the child steps. If both correct steps already exist, inspect their properties without saving and proceed to image verification. If just one exists, the owner creates only the missing message. Resolve a conflicting execution order before proceeding.

2. Right-click the type and select **Register New Step**. Enter message `Create`, primary entity `d365lab_onboardingrequest`, **Calling User**, **PreValidation**, **Synchronous** and execution order `10` if reserved by your owner. Leave filtering attributes empty. Select **Register New Step**.

   ![Select Create and the table first, then set order 10. Leave All Attributes unchanged for Create. If No Filter on Attributes detected appears, select Close and verify Create in Details. On Update, stop and check the two filters.](Media/step.jpg)

   Select Create and the table first, then set order 10. Leave All Attributes unchanged for Create. If No Filter on Attributes detected appears, select Close and verify Create in Details. On Update, stop and check the two filters.

3. Select **Dev** and **Refresh**. Wait until loading finishes. Expand `Onboarding.Day3`, select `Onboarding.Day3.ValidateFollowUp` and check **Details**. If Create is already present, leave it unchanged. If the tree and your previous confirmation disagree, verify the organisation and handler with the owner before adding a step.

4. If Update already exists, inspect it and skip registration. Otherwise right-click the plug-in class, select **Register New Step**, type `Update` in **Message** and choose the exact match. In **Primary Entity**, select `d365lab_onboardingrequest`. Leave Secondary Entity blank. Click outside the field. Check the generated name includes Update and the table.

5. Open the ellipsis beside **Filtering Attributes**. Clear the selection for all columns. Select only `d365lab_followuprequired` and `d365lab_followupnotes`. Confirm the selection. If the field still reads All Attributes, reopen it. Exclude the primary key and Intake received.

   ![Clear Select All / Deselect All. Check Follow-up notes and Follow-up required only, then select OK.](Media/filter.jpg)

   Clear Select All / Deselect All. Check Follow-up notes and Follow-up required only, then select OK.

6. Select **Calling User**, replace execution order 1 with `10`, and check **PreValidation**, **Synchronous** and **Server**. Leave Offline clear and both configuration boxes empty. Verify the event handler is `Onboarding.Day3.ValidateFollowUp`. Capture the completed dialog, then select **Register New Step** once. Pause writes until the image is ready.

   ![Verify order 10 after selecting the table and filters. Check PreValidation and Synchronous before registering.](Media/update.jpg)

   Verify order 10 after selecting the table and filters. Check PreValidation and Synchronous before registering.

7. Expand the class. If a refresh fails, refresh again and check **Details** before retrying. Locate the Update step for the specified table. Expand it and inspect any existing image. If Before is absent, right-click the Update step and select **Register New Image**.

8. Select **Pre Image** only. Enter `Before` in **Name** and **Entity Alias** using a capital B. Open the ellipsis beside **Parameters**. Clear all columns and select only `d365lab_followuprequired` and `d365lab_followupnotes`. Confirm the selection. Capture the dialog and select **Register Image** if creating a new image. Select Update and verify PropertyName is `Target` under Details.

   ![Under Update, choose Pre Image only. Match the alias Before exactly and include both follow-up columns.](Media/before.jpg)

   Under Update, choose Pre Image only. Match the alias Before exactly and include both follow-up columns.

9. Refresh and expand the assembly, class and Update step. Check for one enabled Create, one enabled Update and one Before pre-image under Update. Reopen each for inspection and use **Cancel** to exit. Record the two filter columns, two image columns, alias, stage, mode and order in D3-03. If a value differs, pause testing and have the registration owner correct it.

> **You should see** two steps and one Update image. If Before is missing, repair the image on Update before any test writes.

## Trace a valid creation

Use a valid record so the browser lets the request reach Dataverse. Allow 12 minutes.

1. Have the owner record **Settings > Logging to Plug-in Trace Log** in PRT. If approved, select **All** for the timed test window. Otherwise mark tracing pending.

2. Before creating a record, search Onboarding Requests for Harbor D3 API Control. Reuse only your verified control. If missing, open Harbor D2 API Control without editing it. Select its Harbor Demo Account link. Choose Related > Onboarding Requests. Verify the selected tab and the Day 2 control in the grid. Select New Onboarding Request. Confirm the account is prefilled. Enter Harbor D3 API Control in Request name. Set Follow-up required to Yes, enter “Restore this API control note.” including the final period in Follow-up notes and leave Intake received at No. Select Save. Wait for Saved, copy the link and reopen it. If several accounts share a name, use this related grid to avoid guessing.

   ![After reopening the saved control, check the original note and Intake received = Yes.](Media/receipt.jpg)

   After reopening the saved control, check the original note and Intake received = Yes.

3. On the saved form select **Copy link** if available or copy the address from the browser. Record the value after `id=` up to the next ampersand. Use the request ID, not the appid. Store the URL locally and record the UTC save time.

4. In the model-driven app open **Settings > Advanced Settings > Settings > Customizations > Plug-in Trace Log** where available. Ask the trace owner for the matching entry if classic navigation is unavailable. Filter by ValidateFollowUp, Create and time. Record correlation ID and decision in D3-04.

5. Open the matching trace and locate **Message Block**. Compare the message name and UTC time with your save. Look for `D3 Create` and `reject=False`. Copy only the correlation identifier and the decision. In the app reopen the same GUID to verify the stored note.

> **You should see** Create with reject=False and a saved row. If only failures are logged, a missing success trace is inconclusive. Verify the logging window.

## Microsoft Learn references

- https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/tool

- https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in

- https://learn.microsoft.com/en-us/power-apps/developer/data-platform/logging-tracing

## Summary

You linked the same class to two messages and collected a positive control.

## Clean up

1. Keep the control for Lab 8.

2. Restore the previous logging setting unless the owner is supervising an uninterrupted Lab 8 window.

3. Preserve both steps.

4. Verify the shared solution and other learners’ records are intact.
