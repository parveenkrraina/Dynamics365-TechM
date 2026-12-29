---
lab:
  title: 'Deploy and verify the onboarding extension'
  description: 'Harbor customer onboarding | Day 4 | Deploy and verify the onboarding extension'
  level: 300
  duration: 55
  islab: true
  status: 'draft'
  targetDate: null
---

# Deploy and verify the onboarding extension

Harbor’s coordinator must be able to correct an assigned request without exposing another owner’s work.

In this exercise, you will verify a managed release and submit an acceptance decision.

Allow **55 minutes**. Open your private copy of labfiles/starter/day04-evidence.csv. Use one line per checkpoint. Record the actual time, evidence reference and any blocker.

## Prerequisites

Use an authorised QA target, cleared Lab 9 package, release owner, approved QA connection, two non-admin identities in one business unit and a separate trace owner. Confirm the QA solution is assigned to the approved app users before starting functional tests. Obtain a QA-only approval for labfiles/code/QA.js. A missing permission leaves the affected check pending.

> **Note** Read START.md. Use only your assigned training allocation. Have the environment owner confirm the Dataverse entitlement, app access and permissions listed above. Stop if the environment or caller differs.

## Verify the two test sessions

Use two ordinary accounts in the same QA business unit. The release owner and security administrator perform separate checks. Do not use an administrator as a substitute for either test user.

1. Have the access owner open Manage > Environments > QA > Users > See all. Search each exact sign-in address. Check enabled status, business unit, assigned roles, team memberships and app access. Never choose an account from the display name alone.

![If Users displays this message, record the time and environment. Ask the QA administrator to confirm the account status. A failed list is not evidence that the account is missing.](Media/error.jpg)

2. In Edge select the profile icon > Add profile. Open one separate profile for the coordinator and another for the reviewer. Let each person sign in privately. In each profile open the assigned QA origin followed by /api/data/v9.2/WhoAmI(). Compare with the owner’s approved allocation.

3. Confirm the same QA OrganizationId and BusinessUnitId but different UserId values. Check the profile menu in each app window as well. Record only persona labels in shared evidence. Never include account details or tenant URLs in a learner screenshot.

4. Once the app and synthetic rows are available, the access owner opens Harbor QA API Control and Harbor QA Peer. Use Copy link for each. Check the first owner is the coordinator and the second is the reviewer. Confirm Harbor Demo Account, Follow-up required Yes and the note “Restore this API control note.”

5. Open each direct link in both profiles. For the coordinator expect own Read and Write and no peer access. For the reviewer expect Read on both and Write on neither. If a row will not open, record the read denial and mark write untested. A missing view alone proves nothing.

6. Complete the authorised save and restore steps under Test the access policy only after both users and both rows are verified. Record actual results separately in D4-04 and D4-05. If access is broader than expected, stop and inspect Check Access with the owner.

You should see two distinct, verified QA profiles. If sign-in, role inspection or the app fails, keep the affected result pending. Never create a new role to force a pass.

## Verify the managed release

One release owner performs the import while the group records the evidence. Allow 15 minutes.

1. Open the allocation sheet. Match the managed ZIP name, target URL, release identity and expected version to D4-02. Open **Power Apps**, select the target from the environment selector and verify it differs from Dev. The release owner signs in separately from the coordinator.

2. Confirm the QA organisation URL and existing version. The owner opens **Power Apps > Solutions > Import solution > Browse**, selects the Lab 9 managed ZIP and chooses **Next**. Stop if the target or version differs from the plan.

3. Review dependencies, map the Dataverse reference to the approved QA connection and check any actual environment values. Select **Import** once. If a shared import is already complete, inspect its history instead.

4. Open **Solutions > See history** and compare status, target, version and time with the managed solution listing. Verify the published app, active flow, two steps and Before image. Record D4-03.

5. In QA open **Solutions > Customer Onboarding Extension > Objects**. Inspect the app, **Plug-in assemblies**, both **Plug-in steps**, **Connection references** and **Cloud flows**. The registration owner connects PRT to QA for read-only inspection and expands Update to check alias Before and both columns. Do not register the DLL manually in QA.

> **You should see…** the intended managed version and completed import. A missing prvImportCustomization requires the release owner. Never grant yourself additional privileges.

## Read the saved Demo 6 permissions

Use these settings to predict the four outcomes. The QA administrator prepares the roles. Participants do not edit permissions.

![Two separate roles in the same QA business unit.](Media/both6.jpg)

1. For Harbor QA Coordinator, Onboarding Request has User Read and User Write. Create, Delete, Append, Append To, Assign and Share remain None.

![Coordinator • User means the own-record scope tested in this exercise.](Media/own6.jpg)

2. For Harbor QA Reviewer, Onboarding Request has Business Unit Read and no Write. All six other table operations remain None.

![Reviewer • the reviewer should be able to read both same-unit rows.](Media/review6.jpg)

3. Keep predictions separate from results. Check other roles, team rights, sharing and ownership. A role screenshot does not prove the signed-in user’s effective access.

4. Use the assigned app URL and two separate profiles. The coordinator role here is for Demo 6 only. It cannot by itself create the records needed in the later API exercise. Stop before D4-08 unless a separately approved caller has Create and the required lookup permissions. Never expand this role merely to pass a test.

## Compare a Coordinator with an administrator | Demo 6

For the administrator comparison use these steps instead of provisioning a Reviewer. Leave Reviewer results pending. Skip setup steps 1–3 if the instructor has already verified access.

1. In the Power Platform admin center select Manage > Environments > QA > Users > See all. Search by the full approved username. Check the spelling, enabled status, business unit and access requirements. If no exact match appears, stop and ask the account owner to confirm it.

![The Add user panel lists the eligibility checks. Verify them for the allocated user.](Media/elig7.jpg)

2. The instructor selects the user > Manage security roles. Record existing selections. Select Harbor QA Coordinator only as the additional role. Choose Save, confirm if prompted and reopen the role list. Check team access separately.

![Harbor QA Coordinator is selected. Harbor QA Reviewer remains clear.](Media/selected7.jpg)

3. At make.powerapps.com select QA > Apps > All. Beside Customer Onboarding choose More commands > Share. Select the app, expand Assign a security role, add Harbor QA Coordinator and keep existing selections. Choose Share once. Reopen the list to check the saved role.

![The saved app association includes the Coordinator role. A launch test is still required.](Media/app7.jpg)

4. Keep the administrator window open. In Edge press Ctrl+Shift+N. Open the QA app link supplied by the instructor. Have the Coordinator sign in privately. Check the account menu and QA address before opening Onboarding Requests. If launch fails, capture the error without personal details and recheck steps 1–3.

5. The instructor verifies both request links and the approved customer ID. For this comparison the Coordinator owns Harbor QA API Control and the administrator owns Harbor QA Peer. If either row is missing, wait for the instructor to prepare it. Never use a similarly named record.

6. Open Harbor QA Peer as administrator. Select Check Access > User details. Under User or team, confirm the current administrator. Read Overall Access and inspect the role name in the grid. Record the result in the Admin comparison row for Peer.

![Peer • The administrator can read and write this record.](Media/adminpeer.jpg)

7. In User or team remove the selected name using the × inside the lookup. Type the assigned Coordinator email and press Enter. Select the exact match if the lookup stays open. Verify the displayed user before reading the result.

![Peer • The Coordinator has no access to this administrator-owned record.](Media/kpeer.jpg)

8. Choose Ok. Open Harbor QA API Control and select Check Access again. Confirm the administrator is selected. Record the rights before changing the lookup.

![API Control • The administrator retains access after reassignment.](Media/adminown.jpg)

9. Repeat step 7 on API Control. Compare Overall Access with the role grid. Save the results separately from the sign-in test. Choose Ok.

![API Control • The Coordinator can read and write the owned record.](Media/kown.jpg)

![The role grid identifies the directly assigned Coordinator role.](Media/source8.jpg)

You should see different results for the same Coordinator on the two records. If both show Write, check the owner, additional roles, team access and sharing before editing either note.

10. In the Coordinator window open Harbor QA API Control. Confirm Follow-up required is Yes and the original note is “Restore this API control note.” Change Follow-up notes to “Call confirmed.” Choose Save, refresh and verify the value. Restore the original sentence including its period, save and refresh again.

11. Open the Peer link in the same Coordinator window. Expect access denied. Record the message and time. If it opens, leave the row unchanged and inspect ownership, sharing, team membership and other role grants with the instructor. A missing list entry alone proves nothing.

You should see the Coordinator save and restore the owned note and be denied the peer row. Capture only observed results. Administrator access to both rows cannot demonstrate Reviewer write denial.

12. Close the private session. Retain the synthetic controls for the next lab. Complete the Reviewer rows later using a separate ordinary user with approved Reviewer app access.

## Test the access policy

Use direct record links to distinguish access from view filtering. Allow 15 minutes.

1. Before entering any request, the QA owner opens **Accounts**, searches for Harbor Demo Account and confirms one matching synthetic account. If none exists, choose **New**, enter Harbor Demo Account in **Account Name**, select **Save** and record its ID. If several match, stop and ask for the assigned ID.

2. After the import the owner opens the QA model-driven app and selects **Onboarding Requests**. Search an unfiltered request view for both names in the next step before selecting New. Create only missing controls using the specified values. Select **Save** and **Assign** to the named owner where authorised. Reopen each and copy the link and owner. If assignment is unavailable, use the provisioned controls or mark this test pending.

3. Confirm the following two rows with the owner. Use `Harbor QA API Control` owned by the coordinator and `Harbor QA Peer` owned by the reviewer. Both start at Yes with `Restore this API control note.`. Use separate signed-in browser profiles.

4. Open two separate browser profiles. Sign in with the assigned coordinator and reviewer accounts. Confirm the profile menu shows the intended user in each. Record the role, business unit and two owner IDs before pasting a direct link.

5. As coordinator open your own link, change the note to `Call confirmed.`, save, reopen and restore. Try opening the peer link. Record Read and Write separately in D4-04. If read is denied, mark write untested unless separately observed.

6. As reviewer open both links. Inspect whether editing is available and try only the authorised note change. Record actual outcomes in D4-05. If an unexpected save succeeds, have the owner restore the value and investigate effective roles, teams and sharing.

7. Have the authorised owner open each record and select **Check Access**. Inspect the named user if the option is available. Compare Read and Write with the direct tests. Record any grant from a team, sharing or another role. If access details cannot be viewed, mark the source of the grant pending.

> **You should see…** the coordinator edit their own row only and the reviewer read both without editing. If a button is hidden, distinguish UI evidence from a confirmed privilege denial.

## Prove behaviour and decide

Submit independent evidence for the receipt, form and direct caller. Allow 25 minutes.

1. Using the designated same-owner flow tester, create `Harbor QA Receipt` with Harbor Demo Account, No and blank notes. Match its GUID to the Added run and reopen to confirm receipt Yes. Open the QA flow in Power Automate, inspect the matching trigger and Update a row inputs, then change the request name to Harbor QA Receipt Edited and save. Refresh run history after the agreed observation window. Record both timestamps and whether another run appeared for that GUID. Record D4-06.

2. As coordinator use the QA API Control to attempt Yes with empty notes on the form. Discard and reopen. Confirm the saved original before testing the API. Record D4-07.

3. Use the **coordinator** profile. Verify the owner, Harbor Demo Account, Yes and `Restore this API control note.` on Harbor QA API Control. Ask the QA trace owner to record the prior level and enable All for this window if approved. If the coordinator lacks Create or the required lookup access, record the blocker. Do not grant extra rights.

4. Copy `labfiles/code/QA.js` to the private work folder. Replace REPLACE_ORG_QA with the assigned QA origin without a final slash. Replace REPLACE_ROW and REPLACE_ACCOUNT with the IDs after id= in the QA request and linked account URLs. Replace REPLACE_USER with the coordinator’s Dataverse system user ID. Use lowercase GUIDs without braces. Keep the quotation marks.

5. In the QA app tab open **F12 > Console** only if authorised. Compare `Xrm.Utility.getGlobalContext().getClientUrl()` and `Xrm.Utility.getGlobalContext().userSettings.userId` with the approved origin and caller. Review the complete QA file, check that no placeholders remain and run it once under supervision. If blocked, mark D4-08 pending. Never use Dev.js in QA.

6. Record each printed time and both new row IDs in a fresh API-results.csv. Compare the two rejected creates, two accepted creates, flag-only rejection, two notes-only rejections, same-flag submission, allowed edit and restore against QA traces. Require the D3 business message on each rejection. Reopen the original and both new rows. Confirm the original text, Valid with Yes and meaningful text, and Blank with No and no note. Stop on any mismatch. Do not repeat a partial run.

7. For a wrong form, check the app and active form against the version. For a missing receipt inspect the flow’s connection, owner, scope and matching run. For an accepted blank note verify both QA steps, filters and Before image. Record the defect, source correction and target retest in D4-09.

8. Submit D4-01 through D4-09 with redacted evidence. Decide Accept, Hold or Retest. Name one exception, its owner, corrective action and retest. Explain what would change if the browser check were removed.

> **You should see…** a release decision supported by observed results. If the import or any required control lacks evidence, hold acceptance and list the outstanding test.

## Microsoft Learn references

- https://learn.microsoft.com/en-us/power-apps/maker/data-platform/import-update-export-solutions

- https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solution-history

- https://learn.microsoft.com/en-us/power-apps/user/access-checker

- https://learn.microsoft.com/en-us/power-platform/admin/how-record-access-determined

- https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger

- https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/updaterecord

- https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/retrieverecord

- https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/createrecord

## Summary

You assessed a release against the coordinator’s workflow and the reviewer’s access policy.

## Clean up

1. Restore original notes and trace settings.

2. After sign-off, the owner checks the recorded GUIDs and removes only the approved Valid, Blank and receipt test rows.

3. Reopen both owner controls and verify their original notes remain.

4. Close both sessions, delete configured script copies and preserve the shared app, package, connections and roles.

5. Verify the shared solution and other learners’ records are intact.

