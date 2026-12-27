---
lab:
  title: 'Verify the server rule across write paths'
  description: 'Harbor customer onboarding | Day 3 | Verify the server rule across write paths'
  level: 300
  duration: 45
  islab: true
  status: 'draft'
  targetDate: null
---

# Verify the server rule across write paths

An escalated onboarding request must keep its next action even when an integration clears just the note.

In this exercise, you will compare browser and server errors and prove that a correction still works.

Allow **45 minutes**. Open your private copy of labfiles/starter/day03-evidence.csv. Use one line per checkpoint. Record the actual time, evidence reference and any blocker.

## Prerequisites

Use the published Day 2 app, Lab 7 registration and trace owner, one approved Dev editor with Create, Read, Write and lookup access, browser developer tools and labfiles/code/Dev.js. Use only an isolated training organisation with no other editor on this control.

> **Note** Read START.md. Use only your assigned training allocation. Have the environment owner confirm the Dataverse entitlement, app access and permissions listed above. Stop if the environment or caller differs.

## Check the form and baseline

Establish the saved value independently of the current form. Allow 10 minutes.

1. Open **Onboarding Requests > Harbor D3 API Control** in Dev. Confirm the Lab 7 GUID, your ownership, Harbor Demo Account, Yes and `Restore this API control note.`. If missing, repeat Lab 7’s valid creation once. Resolve duplicates with the owner.

2. Clear notes and select **Save**. Record the exact banner in D3-05. Discard changes and reopen by link in a fresh tab. Read the saved text.

   ![The form says Enter follow-up notes before saving. The request remains unsaved.](Media/banner.jpg)

   The form says Enter follow-up notes before saving. The request remains unsaved.

3. Change notes to `Activation confirmed.`, save and reopen. Restore `Restore this API control note.`, save and reopen again. Verify the saved value. The two Added triggers do not start on this edit.

   ![After reopening, verify Activation confirmed. Restore the original note before the next test.](Media/accepted.jpg)

   After reopening, verify Activation confirmed. Restore the original note before the next test.

> **You should see** the first change blocked and both meaningful saves persist. If blank text persists, repair the form and restore the row before proceeding.

## Optional grid check within the API practice time

Use this check with the assigned Dev editor if you have table access. It tests a direct edit outside the app form. Keep the API evidence separate.

1. Open Power Apps in a second tab. Select Dev > Solutions > Customer Onboarding Extension > Tables > Onboarding Request. Find Onboarding Request columns and data.

2. If columns are missing, select + more beside the columns. Select Request name (Primary), Onboarding Request, Follow-up notes and Follow-up required. Select Save. Do not create a column.

3. Find Harbor D3 API Control. Match the Onboarding Request GUID to the saved app link. Confirm Yes and “Restore this API control note.” Stop on any mismatch.

4. Double-click only Follow-up notes. Select the full note, enter three spaces and press Tab once. Leave the Yes switch unchanged. Wait for the row status. Select the error icon at the left of this row to read the full message.

5. Capture the D3 message only. Return to the app, refresh the saved link and confirm Yes and the original note. In the grid check that the only unsaved edit is yours. Reload the page to discard this rejected draft. Never discard another editor’s work.

> You should see the D3 message below. If the note saved blank, restore the original note in the app, save and reopen. Stop and ask the owner to check the Update filter, Before alias and trace. A pending edit alone proves nothing.

![The D3 prefix identifies the server message. Reopen the saved record to check that the rejected change did not persist.](Media/grid.png)

The D3 prefix identifies the server message. Reopen the saved record to check that the rejected change did not persist.

## Run the controlled API challenge

Use the same permitted identity for the invalid and valid calls. Allow 20 minutes.

1. Make a private copy of `labfiles/code/Dev.js`. Keep the original unchanged. Only the assigned editor runs the matrix. Check that no one else is editing the control. Prepare the parameters before enabling tracing.

2. Open **Harbor D3 API Control** in Dev. In the address bar copy the part from https through the host name as the origin. Copy the request GUID after `id=`. Open the Account link in a separate tab and read its `id=`. Check both names. In a new signed-in tab append `/api/data/v9.2/WhoAmI()` to the origin. Record UserId. Stop if the assigned identity or organization differs.

3. In your private copy replace `REPLACE_ORG_DEV` with the origin without a trailing slash, `REPLACE_ROW` with the request GUID, `REPLACE_ACCOUNT` with the account GUID and `REPLACE_USER` with WhoAmI UserId. Use lowercase GUIDs without braces. Retain the quotation marks. Save and search for `REPLACE_`. Expect zero matches.

4. Open the metadata path in the query sheet using the same origin. Check for `d365lab_Account`. Return to the saved control. Press **F12** in Edge. Choose **Sources** and expand **More tabs** in the left pane if needed. Select **Snippets > New snippet**. Name it `Day3Dev`. Review the complete script, paste it into the editor and press **Ctrl+S**. Do not bypass paste protection. Stop if blocked.

   > **Check the saved snippet.** Before running, switch to Console and back to Sources. Select Day3Dev in Snippets. Verify that the editor contains your saved code through the final STOP handler. If the list is empty, check the Edge profile and reopen your reviewed file. If the page shows Active Onboarding Requests, open Harbor D3 API Control and compare the id in the address bar with the request GUID in the script. Stop if they differ. Check the form heading immediately before execution. If it shows Harbor D2 API Control, leave it untouched. Switch to Harbor D3 API Control and compare the full record ID again. If execution is uncertain, skip Ctrl+Enter. Click Console and retain the output. Ask the owner to check the saved rows and trace count before scheduling another attempt.

5. Predict the ten results in `labfiles/starter/API-results.csv`. Pause here. Have the owner complete steps 1 and 2 under Match the API calls to the plug-in traces below. Continue only when the owner confirms All and flow isolation. With the snippet focused on the saved Dev control, press **Ctrl+Enter** once. Click **Console** to view the output. Wait for Complete or STOP. Capture the table and final status. Do not run it again to obtain a screenshot.

   > **Evidence check.** Keep the same tab open. In Console, type D3 evidence in Filter. Count distinct step numbers from 1 through 10. Clear only the filter and look for Complete or STOP. If two tabs show the same request, inspect both consoles. Do not repeat the test to recover missing output.

   1. Return to the original Edge tab where you ran Day3Dev. Leave it open without refreshing. Check the title for Harbor D3 API Control. If it shows D2, stop and report the mismatch.

   2. Select F12 if Developer Tools is closed. Choose Console. Clear the Filter box without clearing the output. Search for Valid created, then Blank created. Copy each complete line with its UTC time and GUID. Clear the filter and capture the ten rows and final message.

   3. Open labfiles/starter/Dev-queries.txt. In separate signed-in tabs, append query 5 to the Dev origin for each printed GUID. Compare the names and creation times with the run. If either line is missing, preserve the Console and skip this lookup.

   4. If query 3 is empty, ask the owner to open query 6. A zero count means no matching traces were visible. An access error leaves the count unknown. If the rows or traces cannot be matched, record unresolved and do not repeat the writes.

6. Record the two rejected Create attempts with a missing note and spaces. Match each to `D3: Enter follow-up notes before saving.` and a Create trace. On a successful run exactly two new rows remain. Copy the printed Valid and Blank GUIDs. Reopen each by searching the printed request name in **Onboarding Requests** using an unfiltered view.

7. Check Valid has Yes and `Activation confirmed.` Check Blank has No and empty notes. Find the flag-only Update for Blank. Expect flagKey=True, noteKey=False, reject=True. Reopen Blank to confirm it still has No. Use D3-06 for creates and D3-07 for updates.

8. Match the null-only and spaces-only requests to the original Day 3 GUID and UTC window. In each Update trace expect `flagKey=False`, `noteKey=True` and `reject=True`. The saved Yes comes from Before. An explicit null replaces the old note. Reopen the control and verify `Restore this API control note.` remains. A setup error or a browser warning alone cannot establish server rejection. For the repeated Yes submission expect `flagKey=True`, `noteKey=False` and `reject=False`. Confirm the successful notes-only update and final baseline read in the script output.

9. Match the valid note update and restoration to the logs. Use D3-08 for both fresh reads. Compare the receipt flow action inputs with the plug-in filter. A receipt-only update should omit both keys. Missing traces alone do not establish filtering.

10. If STOP appears, preserve the error, timestamp and all printed IDs. Do not rerun. On unexpected acceptance isolate the affected row with the owner, inspect the step, image and trace and check the final reads. A final baseline message alone does not prove the whole test passed.

> **You should see** five business rejections, two valid creates, a permitted edit and restoration. A permission, metadata or Before error is inconclusive. Resolve it before repeating.

### Match the API calls to the plug-in traces

Complete steps 1 and 2 before executing the snippet. Continue with step 3 after the run. Use the existing 20-minute API allocation. Keep the control open. Use labfiles/starter/Dev-queries.txt and labfiles/starter/trace-matrix.csv alongside the console.

1. Before the run, the registration owner opens query 1 in a signed-in Dev tab. Record the value. In the Dev tab of the Plug-in Registration Tool select Settings > Logging to Plug-in Trace Log > All. Refresh query 1 and verify 2. If it remains 0 or 1, stop before sending writes.

   ![Record the starting value. In this Dev session it was Off.](Media/trace-menu-0.jpg)

   Record the starting value. In this Dev session it was Off.

   ![Query 1 returns 2 when All is active. Keep the test interval short.](Media/trace-all.jpg)

   Query 1 returns 2 when All is active. Keep the test interval short.

   ![The Dev trace menu offers Off, Exceptions and All. Check the stored value before and after the run.](Media/trace-menu.jpg)

   The Dev trace menu offers Off, Exceptions and All. Check the stored value before and after the run.

2. In Power Automate select Dev > My flows. Record the two original switch states. Where a competing receipt flow exists, only the authorized owner pauses that extra flow. Verify the intended receipt flow remains On. Record the UTC start and let the assigned editor run the script once.

3. After the last response restore the original settings. Open query 3 in a separate signed-in tab. Replace START and END with the UTC bounds for this run. Read the rows in ascending order. If the result is empty, check the environment, permissions, class spelling and timestamps. Refresh the query without repeating the writes.

   > **Use the execution time.** In labfiles/starter/Dev-queries.txt, copy query 3. Replace START with the UTC second before the first call and END with the second after the last response. Keep the Z suffix. Use performanceexecutionstarttime to match calls. The trace row can be created later. If the result is empty, refresh the query without repeating any writes.

   ![All was active during the test window. Restore the starting value and verify it with query 1.](Media/trace-menu-1.jpg)

   All was active during the test window. Restore the starting value and verify it with query 1.

   ![Verify the initial trace level again. This Dev environment started and ended at 0 (Off).](Media/trace-off.jpg)

   Verify the initial trace level again. This Dev environment started and ended at 0 (Off).

4. For each console step record the UTC start, end, operation, submitted keys, result and affected ID or attempted name. Compare the trace message and flagKey, noteKey and reject values with the matrix. Match the GUID after correlation= to correlationid. Record requestid separately. A request ID is not a correlation ID.

   > **Check the class and decision.** Find the flag-only Update. The class may appear alone or followed by a comma and assembly details. Query 3 accepts both forms. Copy plugintracelogid into query 7 in place of TRACE. Compare the GUID after correlation= with correlationid in query 3. Record requestid separately. Capture the message and save it with your own evidence.

   > **Evidence check.** Work through step 5 first. Locate Blank flag only in the Console. Copy its start and end times to row 5 of trace-matrix.csv. Find an Update within that interval. Check for flagKey=True, noteKey=False and reject=True. The Before image supplies the saved blank note. Verify that the Blank request remains at No with empty notes. Record the correlation ID only if the match is unique.

5. The plug-in does not log the row GUID or note text. Null and spaces can produce identical trace text. Use separate request intervals and execution times with the sequence. If more than one trace fits, mark the match unresolved. Never infer a specific payload from reject=True alone.

   > **Separate similar updates.** Copy the start and end times of Explicit null and Three spaces from the Console. For each interval find one Update execution start inside it. Compare both key markers and the rejection decision. When two traces fit the same interval, leave the match unresolved. Never guess from the order of the rows.

   > **Evidence check.** For steps 6 and 7, compare Explicit null and Three spaces separately. Both submit notes without the flag. Use individual UTC intervals to distinguish them. If timestamps are too coarse, preserve both IDs as candidates and mark both cases unresolved. Repeat for the successful note and restoration in steps 9 and 10.

   ![An empty trace response provides no correlation IDs. Check the saved rows before considering another run.](Media/empty-traces.jpg)

   An empty trace response provides no correlation IDs. Check the saved rows before considering another run.

6. Open the saved control again and compare the exact original note and Yes. Check the two generated rows by their own GUIDs. For the receipt-only action inspect the successful flow run and its input fields. Keep this check separate from the ten API writes.

   > **Verify the final save.** Match Restore to the final Update. Compare the original note and flag with a fresh read of your own control. Keep a screenshot of the saved fields beside the matching trace. Remove identifying details before sharing evidence.

   ![The original note and Yes are intact. These values alone cannot confirm the API writes.](Media/control-final.jpg)

   The original note and Yes are intact. These values alone cannot confirm the API writes.

> **You should see** five business rejections and five accepted operations including restoration. A setup error, missing trace, failed read or ambiguous match stays open. Preserve the output and ask the owner to investigate before repeating.

## Reconcile the saved request

A rejected request alone cannot prove what is stored. Allow 10 minutes.

1. Reopen the original GUID in a new tab. Verify account, Yes and the exact original text. If cleanup failed, stop further tests. Have the owner inspect concurrent edits before restoring the baseline.

2. Compare the browser message with the server error and correlate each server operation with its trace. Explain why the receipt-only update should not invoke the filtered step.

> **You should see** the valid starting state. If a receipt update appears in the validation trace, inspect the actual submitted keys and Update filter.

## Microsoft Learn references

- https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/updaterecord

- https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/retrieverecord

- https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/createrecord

- https://learn.microsoft.com/en-us/power-apps/developer/data-platform/understand-the-data-context

- https://learn.microsoft.com/en-us/power-apps/developer/data-platform/logging-tracing

## Test an isolated receipt update (D3-10)

Allow five minutes within Lab 8. Use this check in place of the optional grid exercise. If trace publication is delayed, preserve the evidence and finish the read-only comparison during the closing review. Work one person at a time in Dev. The registration owner controls tracing. Keep the existing flows on after confirming both receipt triggers are Added only. Stop if another writer is active.

1. In the same Dev app, open **Onboarding Requests**. Search for the full Harbor D3 Valid name from your successful API run. Open it and match the id in the address bar to the Valid GUID. Leave Blank and API Control untouched.

2. Check that **Follow-up required** and **Intake received** both show **Yes** and that **Follow-up notes** reads `Activation confirmed.` Stop on a mismatch. Copy the https origin of the app through the host name, excluding the next slash. Replace ORIGIN and GUID below with that origin and the record id without braces. Open the address in a signed-in Edge tab.

`ORIGIN/api/data/v9.2/d365lab_onboardingrequests(GUID)?$select=d365lab_intakereceived,d365lab_followuprequired,d365lab_followupnotes,modifiedon,versionnumber`

3. Record the version and UTC modifiedon. For each save below, press **Tab**, select **Save**, wait for **Saved**, then refresh the record query. Record each higher version and compare all three values before continuing.

4. Record the original setting using query 1 in labfiles/starter/Dev-queries.txt. In the Dev Plug-in Registration Tool select **Settings > Logging to Plug-in Trace Log > All**. Refresh query 1 and confirm `2`. Open the following trace query in a new tab. Replace START with the current UTC time just before the first edit, using YYYY-MM-DDThh:mm:ssZ.

`ORIGIN/api/data/v9.2/plugintracelogs?$select=performanceexecutionstarttime,correlationid,messageblock&$count=true&$filter=startswith(typename,'Onboarding.Day3.ValidateFollowUp') and messagename eq 'Update' and performanceexecutionstarttime ge START`

5. Change only **Follow-up notes** to `Receipt check confirmed.` Save and verify the row. Refresh the trace tab until one matching Update appears. Match the execution time to the save and copy the correlation ID. Expect `flagKey=False noteKey=True reject=False`. If missing, stop and follow recovery below.

![Opening control. Both choices remain Yes.](Media/receipt-control.jpg)

6. Record the current UTC second as LOWER after the first trace appears. Change only **Intake received** to **No**. Save and verify false in the record query. Keep the temporary note.

![First receipt save. Follow-up remains required.](Media/receipt-no.jpg)

7. Change only **Intake received** back to **Yes**. Save and verify true and a new version. Record UPPER in UTC at least one second after this save and before editing notes.

![Second receipt save. Compare the note with the previous image.](Media/receipt-yes.jpg)

8. Restore only **Follow-up notes** to `Activation confirmed.` Save and check all three original values. Immediately restore the original logging option in **Settings**. Refresh query 1 and match the starting value. Leave the flows and registration unchanged.

![Final readback should match the starting form.](Media/receipt-restored.jpg)

9. Refresh the trace query until the closing notes Update appears with a different correlation ID and the same flags. In a copy of that query replace START with LOWER and append ` and performanceexecutionstarttime lt UPPER` including the leading space. Substitute your UPPER timestamp. Refresh again after the closing trace is visible.

![The bounded query should return zero matches for the two receipt saves.](Media/receipt-count.jpg)

10. In the starter evidence CSV, complete D3-10 with the two receipt versions, UTC bounds, count, both control correlations and cleanup result. Keep IDs in the private class evidence location. Submit cropped fields and count only.

**You should see** two notes traces surrounding two committed receipt changes with zero matching executions between them. A filtering column included in an update can trigger the step even if its value stays the same. This form check does not capture the raw request or prove a flow ran.

**Recovery** If a control is missing, check Dev, logging, trace access and execution time. Refresh again to allow for delayed logging. For extra traces, inspect the two Update filtering attributes and concurrent edits. Mark ambiguous results inconclusive. On interruption, verify ownership, restore the receipt and original note separately and return logging to its recorded setting even if a save fails. Escalate any mismatch to the registration owner.

Microsoft Learn • Verified 27 December 2026

https://learn.microsoft.com/en-us/power-apps/developer/data-platform/best-practices/business-logic/include-filtering-attributes-plugin-registration

https://learn.microsoft.com/en-us/power-apps/developer/data-platform/logging-tracing

## Check the solution before the QA handoff

Use the first 10 minutes of the closing review. Keep the final five minutes for the decision and cleanup. Work in the assigned Dev environment. In a shared environment, one registration owner makes changes. Everyone else observes and records evidence.

1. Open https://make.powerapps.com and check the environment selector. Choose Dev, then Solutions > Customer Onboarding Extension > Objects > All. Clear any search. Check the solution name and confirm it is unmanaged. Stop if the environment or solution differs.

2. Find Plug-in assemblies and Plug-in steps in the left pane. Look for Onboarding.Day3 and the Create and Update steps for Onboarding.Day3.ValidateFollowUp on d365lab_onboardingrequest. Record what is present. If all three exist, skip to step 5. Do not register another copy.

3. Only the authorized owner adds a missing assembly. Choose Add existing > More > Developer > Plug-in assembly. Search for Onboarding.Day3. Compare version and public key token with the approved registration. Select the matching row and choose Add. Wait for the picker to close. If no match appears, check the environment and registration with the owner.

4. For missing steps, choose Add existing > More > Developer > Plug-in step. Search for Onboarding.Day3.ValidateFollowUp. Wait for the results to load. Confirm the message, handler and table on each row. Select only missing steps. If selecting the second clears the first, use the header checkbox only when the filtered list contains exactly the two required rows and both are missing. Check the selected count, then choose Add.

5. Return to Objects > All. Refresh the solution and check the assembly and both step names. Check that both steps show On. If one is missing, reopen the step picker for that step alone. Never infer step membership from the assembly row.

![Dev example after adding the components. Check names as well as counts.](Media/component-counts.jpg)

Dev example after adding the components. Check names as well as counts.

6. In PowerShell run pac tool prt if the registration tool is closed. Connect to the same Dev organization. Select Refresh. Expand Onboarding.Day3 > Onboarding.Day3.ValidateFollowUp. Inspect Create and Update individually. Confirm synchronous PreValidation, execution order 10 and the request table. Close without saving.

7. On Update, compare Filtering Attributes with the two names below. Expand Update and open the existing image. Confirm Pre Image, Name and Entity Alias Before, and message property Target. Compare Parameters with the same two columns. Close without saving. Create needs no pre-image.

![Both follow-up columns must be present. Column order does not affect this comparison.](Media/image-columns.jpg)

Both follow-up columns must be present. Column order does not affect this comparison.

8. Enter D3-09 in labfiles/starter/day03-evidence.csv. Record the solution name, assembly version, messages, filter, alias and both columns. Explain why clearing only the note can fail when the saved flag is Yes. Capture the solution list and image settings without account details.

You should see one matching assembly and two matching enabled steps, with Before under Update. If any check fails, mark the handoff blocked and tell the registration owner which item differs. A Dev image check cannot prove that the image reached QA. Leave export, import and role tests for Day 4.

Microsoft Learn — https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in

## Summary

You tested two caller paths and distinguished business rejection from setup failure.

## Clean up

1. Record the two generated row IDs.

2. After sign-off the owner opens each by ID, verifies the generated name and owner and deletes only those disposable rows if authorised.

3. Refresh the list. The registration owner must restore the initial trace level and any temporarily paused flow, even after STOP. Reload the settings query and both flow details to verify the original values.

4. In **Sources > Snippets**, right-click your configured Day3Dev snippet and choose **Remove** if available. Close developer tools. Remove only your private configured copy after saving evidence. Keep the shared script, registration and original control.

5. Verify the shared solution and other learners’ records are intact.
