# Dynamics 365 CRM Technical Development
## Participant guide for Harbor onboarding and the Day 4 capstone

Harbor’s activation date has moved. A coordinator marks the request for follow-up. The next coordinator can now find it in the queue, but what happens if an integration clears the note that explains what to do next?

Across **10 labs over 4 days**, you’ll build and test one Customer Onboarding Extension in Dataverse. You will test the rule through the form and API, then decide whether the managed release meets the validation and record access requirements.

**Planned lab time is 7 hours 20 minutes**, excluding setup and breaks. Follow the lab links in order for the full procedures. Use the checkpoints below before moving on.

## Choose your starting point

- **Starting Day 1** — Read the [Harbor case study (PDF)](labfiles/starter/D365_CRMTECH_Harbor_Case_Study_v1.0.pdf) and complete the [Day 1 checks](labfiles/starter/01-start-here.md). Use the PDF here if the Word link in the checks is unavailable.
- **Joining on Day 2** — Follow the [Dev setup guide](labfiles/starter/02-start-here.md). Continue with your published Day 1 app or use the unmanaged starter only in an instructor-approved allocation. The starter supplies the app and table. You build the flow and JavaScript in Labs 3 and 4.
- **Joining on Day 3** — Complete [Prepare Harbor Dev](Instructions/Labs/START.md) before Lab 6. Use the same Dev organisation as Day 2. Open **Harbor D2 API Control**, check the account and note against the Lab 6 screenshot, then close without saving.
- **Joining on Day 4** — Bring the Lab 8 results and confirm the QA target, release owner and test accounts before [Lab 9](Instructions/Labs/09-prepare-the-managed-release-candidate.md).
- **Starting the Day 4 capstone** — Find your team’s [case study](#day-4-capstone-case-studies) and review the business rules before you design your solution.

## Check your environment

Use your private allocation sheet to confirm the signed-in account, environment and app URL. Have the administrator confirm your entitlement, maker privileges and runtime access. Stop if the account or environment differs from your allocation.

| Environment | What to do |
|---|---|
| QA | Inspect the managed sample on Day 1. Verify the approved release with assigned QA accounts on Day 4. Only the designated importer loads the managed package. |
| Dev | Work in the same unmanaged **Customer Onboarding Extension** solution throughout. Check the environment in Power Apps and Power Automate before making changes. |

In Dev, search Accounts for **Harbor Demo Account**. Expect exactly one match. Ask the administrator to resolve missing or duplicate data before creating requests.

## Day 1 · Build the intake and follow-up queue (1 h 45 min)

| Lab | What you will verify | Time |
|---|---|---:|
| [1 · Inspect the sample and prepare Dev](Instructions/Labs/01-inspect-and-prepare-dev.md) | Trace a sample request through the app and prepare the Dev solution. | 50 min |
| [2 · Build the onboarding intake](Instructions/Labs/02-build-the-onboarding-intake.md) | Check that the right request enters the follow-up queue and that the notes field appears when needed. | 55 min |

**Before leaving Dev**, reopen both practice requests in the published **Customer Onboarding** app. Check that the broader view shows both and the follow-up queue shows only the flagged request. Verify that **Show Follow-up Notes** is active on **Onboarding Intake**. Restore the original note and leave **Intake received** set to **No** on both rows.

## Day 2 · Automate receipt and test form validation (2 h)

Start with [Confirm the data and access](labfiles/starter/02-start-here.md#confirm-the-data-and-access). Keep the [Day 2 test cases](labfiles/data/day02-test-cases.csv) open alongside the app.

| Lab | What you will verify | Time |
|---|---|---:|
| [3 · Record intake receipt](Instructions/Labs/03-record-intake-receipt.md) | Match a receipt flow run to the saved request and compare a create with an edit. | 25 min |
| [4 · Validate the onboarding form](Instructions/Labs/04-validate-onboarding-form.md) | Test form saves and step through a rejected save with a breakpoint. | 60 min |
| [5 · Compare form and API outcomes](Instructions/Labs/05-compare-form-and-api-outcomes.md) | Try the same change through the form and API, then verify that the original note is restored. | 35 min |

### What to carry into Day 3

1. Match the new request ID to its receipt flow run and verify the saved receipt flag. Compare the run history after editing the same request.
2. Keep the published JavaScript library, On Save handler and flow. Reopen **Harbor D2 Form Control** and confirm that the corrected note persisted.
3. On **Harbor D2 API Control**, verify **Follow-up required** is **Yes** and the saved note is exactly **Restore this API control note.** Include the final period. Confirm with a fresh read after restoration.

The form handler runs when the coordinator saves in the app. A direct API write skips that handler. Keep your Lab 5 result so you can explain what changes after registration.

## Day 3 · Enforce the rule in Dataverse (2 h 10 min)

### Prepare your workstation and agree on roles

Follow the [Day 3 setup checklist](Instructions/Labs/START.md#check-access-and-tools-before-the-class) before class. Match the app’s runtime URL to your assigned Dev organisation. Run `dotnet --list-sdks` to check for the .NET 8 SDK used for CLI setup. The plug-in targets .NET Framework 4.6.2. Run `pac help` and `pac tool prt` separately to verify the tools.

- **Everyone** needs Windows, Visual Studio 2022 or later with **.NET desktop development**, the **.NET Framework 4.6.2 targeting pack** and the complete extracted package. Lab 6 assumes C:\CRM34. Substitute your extraction folder throughout.
- **Registration owner** needs approved assembly, step and trace permissions, Power Platform CLI and the Plug-in Registration Tool. Inspect existing registrations together before adding anything. Other participants observe the owner’s changes.
- **One approved editor** runs Lab 8 in isolated Dev with Create, Read, Write and lookup access. Use Edge developer tools. Keep other editors off the control during testing.

Make private copies of the [checkpoint log](labfiles/starter/day03-evidence.csv), [API results](labfiles/starter/API-results.csv) and [trace matrix](labfiles/starter/trace-matrix.csv) before the timed exercises.

| Lab | What you will verify | Time |
|---|---|---:|
| [6 · Build the validation assembly](Instructions/Labs/06-build-the-validation-assembly.md) | Produce a signed Release DLL and predict the result of partial updates. | 45 min |
| [7 · Register and trace the server rule](Instructions/Labs/07-register-and-trace-the-server-rule.md) | Inspect Create and Update, verify the Before image and trace an allowed creation. | 40 min |
| [8 · Verify the server rule across write paths](Instructions/Labs/08-verify-the-server-rule-across-write-paths.md) | Compare form and API outcomes, match ten API cases to traces and verify restoration. | 45 min |

### How to predict a partial update

**When Follow-up required is Yes, the proposed note must contain at least one non-whitespace character.** On Update, the plug-in reads submitted fields from **Target** and fills in omitted fields from the **Before** pre-image. An explicit null clears the note. An omitted note keeps its saved value.

| Saved state | Fields sent in the update | Expected result |
|---|---|---|
| No, blank note | Flag only, changed to Yes | Reject because the saved note is blank. |
| Yes, valid note | Note only, set to null or spaces | Reject because the saved flag still applies. |
| Yes, valid note | Flag only, repeated as Yes | Allow because the saved note remains valid. |
| Yes, valid note | Note only, replaced with a clear next action | Allow and verify the new text with a fresh read. |

### Run and document the comparison

1. With the owner, verify both steps run synchronously in **PreValidation** on the request table. Check that Update filters on the flag and notes and that the **Before** image includes both columns.
2. Open **Harbor D3 API Control**. Leave the Day 2 control untouched. Use the [Dev queries](labfiles/starter/Dev-queries.txt) to check the caller, record IDs and metadata as directed in Lab 8.
3. Predict all ten outcomes. Review and configure a private copy of [Dev.js](labfiles/code/Dev.js). Wait for the owner to confirm tracing is set to **All** and the receipt flow is isolated. Run the snippet **once** and retain the console output.
4. Match each attempt to its UTC time, row ID or attempted name, trace correlation ID and fresh read. A business rejection should report **D3: Enter follow-up notes before saving.** Record setup or permission errors as blockers. If the script reports **STOP** or execution is uncertain, preserve the output and have the owner inspect rows and traces before any retry.
5. Verify the valid change and the restored original note separately. Record the isolated receipt update under D3-10. Complete the D3-09 solution and image inspection during the [closing review](Instructions/Labs/START.md#closing-review) after Lab 8. For unresolved checks, record the owner and retest plan.

### Finish safely

The owner restores the original trace level and any paused flow, even after **STOP**, then verifies both settings. Record the two generated IDs. After sign-off, only the authorised owner may delete those disposable rows after matching their IDs, names and owners. Keep the original control, registrations and shared solution. Remove your configured snippet after saving evidence. Keep the signing key private on the assigned VM.

## Day 4 · Deploy and verify the managed release (1 h 25 min)

Make private copies of the [Day 4 evidence log](labfiles/starter/day04-evidence.csv), [Demo 6 access matrix](labfiles/starter/Demo6.csv) and a fresh [API results sheet](labfiles/starter/API-results.csv).

| Lab | What you will verify | Time |
|---|---|---:|
| [9 · Prepare the managed release candidate](Instructions/Labs/09-prepare-the-managed-release-candidate.md) | Compare Dev and QA versions, inspect dependencies and check the managed ZIP and Update image. | 30 min |
| [10 · Deploy and verify the onboarding extension](Instructions/Labs/10-deploy-and-verify-the-onboarding-extension.md) | Verify the import, test record access and compare form, receipt flow and API results in QA. | 55 min |

### Decide whether to accept the release

1. Confirm Dev and QA are distinct organisations. Use the intact Lab 9 managed ZIP with a version above the installed QA version. Hold the import if the target, version, assembly, steps or **Before** image cannot be verified.
2. Have the release owner import the package and verify the solution history. Use separate browser profiles for the Coordinator and Reviewer. As Coordinator, save and restore **Harbor QA API Control**, then open **Harbor QA Peer** by direct link and verify access is denied. If read is denied, mark write untested unless separately observed.
3. With QA approval, configure a private copy of [QA.js](labfiles/code/QA.js) as directed in Lab 10. Match all ten outcomes to QA traces and fresh reads. Stop on a mismatch or partial run. Restore the original notes and trace settings, then verify both controls.
4. Submit redacted evidence for **D4-01 through D4-09** and choose **Accept**, **Hold** or **Retest**. Hold acceptance if import or required test evidence is missing. Record the exception, owner, corrective action and retest.

## Day 4 capstone case studies

Each team of eight builds a working proof of concept for a different client. Open your team’s PDF for the full requirements, test cases and deliverables. The capstone is separate from the 7 hours 20 minutes allocated to the ten Harbor labs.

| Team | Case study (PDF) | Key rules to test |
|---|---|---|
| 01 | [Sales discount and deal approval](Case%20Studies/Capstone%20SalesDiscount.pdf) | Require a commercial reason above 15% and manager approval above 20%. Reject discounts above 30%. |
| 02 | [Marketing campaign budget control](Case%20Studies/Capstone%20CampaignBudget.pdf) | Warn at 80% budget utilisation and alert the regional manager at 90% or higher. |
| 03 | [Partner deal registration](Case%20Studies/Capstone%20PartnerRegistration.pdf) | Require justification above ₹1,000,000. Allow 1–90 days and warn above 60 elapsed calendar days. |
| 04 | [Customer credit and order control](Case%20Studies/Capstone%20CreditControl.pdf) | Warn above 80% projected utilisation and notify Finance above 90% for accepted credit orders. Allow orders that reach the credit limit exactly. |
| 05 | [Contract renewal and pricing](Case%20Studies/Capstone%20ContractRenewal.pdf) | Allow a reduction of exactly 20%. Include both the exercise date (29 December 2026) and the date 30 calendar days later in the renewal window. |

## Course files

- [Schema reference](labfiles/starter/schema.csv)
- [Account seed](labfiles/data/accounts.csv), [onboarding request inputs](labfiles/data/onboarding-requests.csv), and [form test cases](labfiles/data/day02-test-cases.csv)
- [Managed QA sample](labfiles/starter/CustomerOnboardingExtension_1_0_0_2_managed.zip) and [unmanaged Dev starter](labfiles/starter/CustomerOnboardingExtension_1_0_0_1.zip)
- [Day 2 setup PDF](labfiles/starter/D365_CRMTECH_Day02_StarterSetup_v1.0.pdf)
- [Day 3 project](labfiles/code/Onboarding.Day3/Onboarding.Day3.csproj), [validation source](labfiles/code/Onboarding.Day3/ValidateFollowUp.cs) and [signing key script](labfiles/code/New-StrongNameKey.ps1)
