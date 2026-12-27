# Day 3 | Prepare Harbor Dev

Use the existing Customer Onboarding Extension in the dedicated Day 2 Dev environment. Keep the delivered data, solution and flows. Do not import the equipment solution, reset its data or turn on code apps for this exercise.

## Check access and tools before the class

1. Extract this ZIP to an empty folder. The examples use C:\CRM34. Open https://make.powerapps.com and select Dev. Choose Solutions > Customer Onboarding Extension > Objects > Apps > Customer Onboarding > … > Play. Compare the runtime organisation URL with the assigned Dev URL. Do not use the maker portal address as the organisation URL.
2. Ask the environment owner to verify Dataverse access, app and flow entitlements and the assigned registration identity. AB-400 setup uses an administrator. Its plug-in lab also lists System Customizer. Confirm effective registration and trace permissions separately. Do not elevate learner accounts to repair an access issue.
3. In the app choose Onboarding Requests > Active Onboarding Requests. Open Harbor D2 API Control. Compare the note and account with the screenshot in Lab 6. Close without saving. Ask the instructor to resolve discrepancies.
4. Open Visual Studio Installer > Modify. Check .NET desktop development and the .NET Framework 4.6.2 targeting pack. Use Visual Studio 2022 or later. In PowerShell run dotnet --list-sdks. Look for an 8.0 SDK for the AB-400 CLI setup. The application target is .NET Framework 4.6.2.
5. Open PowerShell. Run the following commands individually.

~~~powershell
pac help
pac tool prt
~~~

6. If pac is not recognised, run `dotnet tool list --global`. If Microsoft.PowerApps.CLI.Tool is absent and the approved feed is available, run `dotnet tool install --global Microsoft.PowerApps.CLI.Tool`. Reopen PowerShell and repeat step 5. Do not reinstall a working tool.

7. If the service index is unavailable, run `dotnet nuget list source`. Confirm the approved source is enabled. Keep certificate verification on. If PRT already runs, use that window. For the project restore, use the instructor-provided local feed when available. An offline project restore does not install PRT.

8. Select Create New Connection, select Office 365 and check Display list of available organizations. Clear Sign in as current user for interactive login. Select Login, sign in privately and select the exact Dev organisation used on Day 2. Select Login again. Wait for the plug-in tree and check for existing registrations before making changes.

## Follow the guided sequence

1. In Instructions/Labs open Lab 6. Generate the key locally and open the supplied project. Build Release. Check bin\Release\net462\Onboarding.Day3.dll. The complete project uses the class in labfiles\code\Onboarding.Day3.
2. Observe the instructor registering the two steps. In Lab 7 inspect the same registration when sharing Dev. Only a designated owner creates missing steps.
3. In Lab 8 use the separate Harbor D3 API Control and the approved Dev.js procedure. Do not edit the Day 2 control. Record evidence in labfiles/starter. Restore controls and logging as specified.

## Closing review

After Lab 8, complete D3-09 during the scheduled closing review. Inspect existing components first. Leave the original Day 2 control unchanged.
