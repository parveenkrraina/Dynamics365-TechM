---
lab:
  title: 'Prepare the managed release candidate'
  description: 'Harbor customer onboarding | Day 4 | Prepare the managed release candidate'
  level: 300
  duration: 30
  islab: true
  status: 'draft'
  targetDate: null
---

# Prepare the managed release candidate

Harbor’s support lead needs a repeatable release after the escalation fix.

In this exercise, you will assemble the components and identify what must be configured in QA.

Allow **30 minutes**. Open your private copy of labfiles/starter/day04-evidence.csv. Use one line per checkpoint. Record the actual time, evidence reference and any blocker.

## Prerequisites

Use the completed Dev solution, Lab 8 evidence, an authorised solution maker with checker and export access, and a named QA release owner. Work in pairs. The manual managed route is used for this exercise.

> **Note** Read START.md. Use only your assigned training allocation. Have the environment owner confirm the Dataverse entitlement, app access and permissions listed above. Stop if the environment or caller differs.

## Confirm source and target before release

Use the first part of the inventory time. Ask the assigned environment owner to share the screen if you cannot open the admin center.

1. Open https://admin.powerplatform.microsoft.com and choose Manage > Environments. Read Name, Type, State, Dataverse and Region across the same row. In this exercise choose Dev as source and QA as target. If your allocation differs, use the two names supplied by your owner.

![QA and Dev each show Sandbox, Ready, Dataverse Yes, Managed No and India. Managed here describes the environment setting.](Media/pair.jpg)

2. Open each environment name separately. Copy Environment URL from its details. In each signed-in tab use the HTTPS origin followed by /api/data/v9.2/WhoAmI(). Remove the trailing slash from the origin first. Keep OrganizationId, UserId and BusinessUnitId on the assigned VM.

3. Compare OrganizationId across Dev and QA. They must differ. The same person can have different UserId values in different organisations. This does not prove that two people are available.

4. At https://make.powerapps.com choose Dev > Solutions. Search for Customer Onboarding Extension. Record its unique name, version and managed status. Ask the release owner to repeat the search in QA. Record a missing solution only after a successful search with sufficient privileges.

![Dev example. CustomerOnboardingExtension is unmanaged at 1.0.0.1. Compare with your own approved inventory.](Media/source.jpg)

5. In Dev open the solution > Objects. Inspect plug-in assemblies and plug-in steps. In a terminal run pac tool prt. Connect to the assigned Dev URL. Expand Onboarding.Day3 > Onboarding.Day3.ValidateFollowUp > Update > Before. Read the properties without saving changes.

![Pre-image type 0, alias Before, property Target and the two follow-up attributes. The order of columns can differ.](Media/before1.jpg)

You should see distinct organisations and a known target baseline. If only the Dev version is visible, leave D4-01 incomplete. Continue read-only inspection. Hold export and import until the release owner resolves the target and version.

![QA already has managed version 1.0.0.2. Presence alone does not prove release completeness.](Media/qav6.jpg)

Stop before a live import or invalid API call if the expected assembly, steps or image are missing. Ask the instructor to reconcile the installed version with the release inventory.

## Inspect the extension

Compare the solution inventory with the registered system. Allow 15 minutes.

1. In **Power Apps** choose the assigned Dev environment. Ask the owner for the QA target name and current version. Write both in D4-01. If the same organisation was supplied twice, stop.

2. Open the Lab 8 evidence. Check that the restored control and both message decisions were recorded. Mark missing evidence as a blocker before reviewing the inventory.

3. Open **make.powerapps.com > Solutions > Customer Onboarding Extension** in Dev. Record unique name, publisher and current version. Under **Objects** inspect the request table, Account lookup, form, views, visibility rule, model-driven app and script library.

4. Under **Tables > Onboarding Request > Columns**, compare the five business columns with schema.csv. Open **Forms > Onboarding Intake**. Inspect the form library, both On Change handlers and the On Save handler. Expect CustomerOnboarding.onChange on each follow-up field and CustomerOnboarding.onSave on the form, with execution context enabled. Exit without saving.

5. Open **Views** and inspect the follow-up filter. Under **Business rules**, confirm the visibility rule is active. In **Apps** open the published Customer Onboarding app and check that the intake form is the one the coordinator receives.

6. Open **Cloud flows > Record Harbor Intake Receipt**. Verify Added, User scope, request GUID mapping and the Dataverse connection reference. Note the QA identity required to own or run the flow.

7. Compare **Plug-in assemblies** and **Plug-in steps** with PRT. If missing, the owner selects **Add existing > More > Developer > Plug-in assembly** and selects Onboarding.Day3. Repeat with **Plug-in step** for both steps. Confirm the Before image under Update in PRT and verify its inclusion in the exported solution metadata.

8. Record the inventory in D4-01. Identify the environment-specific settings actually used. Do not create dummy variables or include test rows or credentials.

> **You should see…** one assembly and two steps. If an object is absent, have the maker add it in Dev and repeat the inventory.

## Check and export the candidate

The target owner needs an identifiable version and a dependency record. Allow 15 minutes.

1. Select the solution in **Solutions**. Select **Solution checker > Run**. Review results and record finding, severity, disposition and owner. If still running, keep clearance pending.

2. Return to the solution list. Select **… > Solution checker > View results** when it finishes. Open each finding and record the affected object, severity and owner. Use **Download results** for the private release record. A clean report does not prove the role tests.

3. For the form, flow and app open **Advanced > Show dependencies** where available. Check required components against the QA inventory. Hold the release for unresolved dependencies or blocking findings.

4. With owner approval select **Export solution**, publish reviewed changes in isolated Dev and select **Next**. Use the owner’s next version, strictly above the installed QA version of 1.0.0.2. Select **Managed** and **Export**.

5. Download the completed ZIP. Keep it intact. Inspect a read-only copy of solution.xml for version and managed flag and customizations.xml for the Update image alias Before and its columns. Record package name, version, reviewer and QA mapping in D4-02.

6. In File Explorer copy the ZIP to a separate review folder. Right-click the copy, select **Extract All** and open solution.xml in a text editor. Search for `<Version>` under SolutionManifest and `<Managed>1</Managed>`. In customizations.xml search for `Before` within the Update step image, then verify both logical names in its attribute list. If absent or ambiguous, hold for the release owner. Never rebuild the ZIP from this folder.

> **You should see…** one identified managed artifact. If metadata is incomplete or the checker is pending, record Hold and nominate a retest owner.

## Microsoft Learn references

- https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in

- https://learn.microsoft.com/en-us/power-apps/maker/data-platform/use-powerapps-checker

- https://learn.microsoft.com/en-us/power-apps/maker/data-platform/export-solutions

## Summary

You prepared a candidate and documented the target configuration.

## Clean up

1. Keep the unmodified artifact in the approved handoff location.

2. Remove inspection copies and confirm no QA import has started.

3. Verify the shared solution and other learners’ records are intact.

