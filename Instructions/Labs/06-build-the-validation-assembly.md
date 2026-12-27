---
lab:
  title: 'Build the validation assembly'
  description: 'Harbor customer onboarding | Day 3 | Build the validation assembly'
  level: 300
  duration: 45
  islab: true
  status: 'draft'
  targetDate: null
---

# Build the validation assembly

Harbor’s coordinator sees a warning, but an integration can still submit a request without a next action.

In this exercise, you will build the server check and explain how it handles a partial update.

Allow **45 minutes**. Open your private copy of labfiles/starter/day03-evidence.csv. Use one line per checkpoint. Record the actual time, evidence reference and any blocker.

## Prerequisites

Use Windows and Visual Studio 2022 or later with **.NET desktop development** and the **.NET Framework 4.6.2 targeting pack**. Extract the complete archive to `C:\CRM34` or substitute your actual extraction root throughout. Complete START.md before this exercise.

> **Note** Read START.md. Use only your assigned training allocation. Have the environment owner confirm the Dataverse entitlement, app access and permissions listed above. Stop if the environment or caller differs.

## Prepare the project

Keep this assembly separate from your form script. Allow 10 minutes.

1. In **File Explorer**, open `C:\CRM34\labfiles\code`. Verify New-StrongNameKey.ps1 and Dev.js. Open the Onboarding.Day3 subfolder and confirm Onboarding.Day3.csproj and ValidateFollowUp.cs. If absent, extract the ZIP again.

2. In the assigned Dev app choose **Onboarding Requests**. Open the existing Day 2 API control without editing it. Verify Harbor Demo Account, Follow-up required Yes and the saved note. If the supplied Dev is empty, ask for the prebuilt Day 2 allocation. Compilation can continue offline.

> **Note** Select Solutions > Customer Onboarding Extension > Objects > Apps. Open the Customer Onboarding row menu and select Play. In Active Onboarding Requests, open Harbor D2 API Control. Read the values below without editing or saving. If they differ, leave the record untouched and notify the instructor.

![Day 2 control in Dev. Verify the account, both Yes values and the exact saved note before proceeding.](Media/control.jpg)

3. Open **Visual Studio Installer > Modify > Workloads** and check **.NET desktop development**. Under **Individual components**, search for `4.6.2 targeting pack`. Confirm .NET Framework 4.6.2 is present. Have the VM owner install any missing component before the build.

4. In **PowerShell**, run `Set-Location C:\CRM34\labfiles\code`. Review New-StrongNameKey.ps1, then run `.\New-StrongNameKey.ps1`. Expect a new key or an existing key retained. Run `Test-Path .\Onboarding.Day3\Onboarding.Day3.snk` and expect True. Never distribute or commit this key.

5. In Visual Studio choose **File > Open > Project/Solution**. Open `C:\CRM34\labfiles\code\Onboarding.Day3\Onboarding.Day3.csproj`. In **Solution Explorer**, right-click the solution and select **Restore NuGet Packages** if available. Otherwise build to trigger restore. Expand Dependencies > Packages and verify Microsoft.CrmSdk.CoreAssemblies 9.0.2.60. Record the version in D3-01.

6. Open **ValidateFollowUp.cs** in the project. Compare Table, Flag and Notes with `labfiles\starter\schema.csv`. Confirm the namespace Onboarding.Day3 and the public ValidateFollowUp type. Do not add another class or copy of the file.

> **You should see** one public ValidateFollowUp class and a resolved Microsoft.Xrm.Sdk reference. If the target is missing, ask the VM owner to repair the targeting pack before continuing.

## Trace the proposed values

A caller may send just one column. Decide which value wins before you build. Allow 20 minutes.

1. Locate **Execute**. Follow the message check and Target extraction. For Create, start with an empty image. For Update, find the image named `Before`.

2. Find the line beginning `bool? flag`. Compare the two Contains checks. Mark which branch reads Target and which reads Before. Find the exception for a missing image and write its exact message beside D3-02.

3. On paper, use Before = Yes and `Call tomorrow`. Set Target to notes = null only. Underline the two Contains tests. Record the source and result for each column in D3-02.

4. Repeat with Target = flag false only, then with Before = No and blank and Target = flag true only. Explain why a missing key and an explicit null produce different decisions.

5. Find the local line that begins `bool reject =`. Select that line only and note the original expression. Leave the trace and exception lines unchanged.

6. Immediately inside the class, above Execute, add `private static bool Reject(bool? flag, string text) { return flag == true && string.IsNullOrWhiteSpace(text); }` on its own line. Replace the original local assignment with `bool reject = Reject(flag, text);`. Save the file. Check there is exactly one Reject method.

> **You should see** reject, allow and reject in that order. If the first case passes, check whether a null-coalescing expression recovered the old note.

## Sign and build the library

> **Build target.** Slide 22 uses .NET Framework 4.6.2 and Release. The supplied project targets net462. The earlier Dev rehearsal used .NET Framework 4.8. Keep the existing Dev registration intact. For a fresh build, restore Microsoft.NETFramework.ReferenceAssemblies.net462 1.0.3 through the approved feed. If the Visual Studio targeting pack is unavailable, the VM owner can verify the command-line build from the project folder.

~~~powershell
Set-Location C:\CRM34\labfiles\code\Onboarding.Day3
dotnet restore
dotnet build --no-restore -c Release
~~~

Check for zero errors and a new Release DLL. If restore fails, stop and use the approved package source. Do not use an older output.

Registration needs the compiled class, not the source file. Allow 15 minutes.

1. Right-click **Onboarding.Day3 > Edit Project File**. Check TargetFramework is `net462`, SignAssembly is `true` and AssemblyOriginatorKeyFile is `Onboarding.Day3.snk`. Do not generate a second key. Close the project file without making changes.

2. Select **Release** in the toolbar, then **Build > Build Solution**. Open **View > Output**, select **Build** and verify success. Record the DLL path in D3-01. If restore fails, check the approved feed with the VM owner. A previous DLL does not prove this build succeeded.

3. Open `C:\CRM34\labfiles\code\Onboarding.Day3\bin\Release\net462`. Verify `Onboarding.Day3.dll` and its timestamp. In **View > Object Browser**, inspect the project type and Execute method.

4. Open **Tools > Command Line > Developer PowerShell**. Run `Set-Location C:\CRM34\labfiles\code\Onboarding.Day3\bin\Release\net462`. Run `[Reflection.AssemblyName]::GetAssemblyName((Resolve-Path .\Onboarding.Day3.dll).Path).FullName`. Record the version and non-null public key token. If null, check the project signing properties and rebuild.

> **You should see** a successful build and Onboarding.Day3.ValidateFollowUp. If the folder differs, follow the build output. Resolve reference errors before handing off.

## Microsoft Learn references

- https://learn.microsoft.com/en-us/power-apps/developer/data-platform/tutorial-write-plug-in

- https://learn.microsoft.com/en-us/power-apps/developer/data-platform/build-and-package

- https://learn.microsoft.com/en-us/power-apps/developer/data-platform/understand-the-data-context

## Summary

You built the rule that evaluates the proposed request. The next exercise attaches the assembly to two messages.

## Clean up

1. Keep the signed Release DLL and source in the assigned VM.

2. Close the package manager and confirm the shared solution is unchanged.

3. Verify the shared solution and other learners’ records are intact.
