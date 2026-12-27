using System;
using Microsoft.Xrm.Sdk;
namespace Onboarding.Day3
{
    public sealed class ValidateFollowUp : IPlugin
    {
        const string Table = "d365lab_onboardingrequest";
        const string Flag = "d365lab_followuprequired";
        const string Notes = "d365lab_followupnotes";
        public void Execute(IServiceProvider services)
        {
            var c = (IPluginExecutionContext)services.GetService(typeof(IPluginExecutionContext));
            var log = (ITracingService)services.GetService(typeof(ITracingService));
            bool update = c.MessageName == "Update";
            if (c.PrimaryEntityName != Table || (!update && c.MessageName != "Create")) return;
            var target = c.InputParameters.Contains("Target") ? c.InputParameters["Target"] as Entity : null;
            if (target == null) throw new InvalidPluginExecutionException("D3 setup error. Check Target.");
            var before = new Entity(Table);
            if (update)
            {
                if (!c.PreEntityImages.Contains("Before"))
                    throw new InvalidPluginExecutionException("D3 setup error. Check Before.");
                before = c.PreEntityImages["Before"];
                if (!target.Contains(Flag) && !before.Contains(Flag))
                    throw new InvalidPluginExecutionException("D3 setup error. Check flag image.");
            }
            bool? flag = (target.Contains(Flag) ? target : before).GetAttributeValue<bool?>(Flag);
            if (!flag.HasValue && (update || target.Contains(Flag)))
                throw new InvalidPluginExecutionException("D3 setup error. Check flag.");
            string text = (target.Contains(Notes) ? target : before).GetAttributeValue<string>(Notes);
            bool reject = flag == true && string.IsNullOrWhiteSpace(text);
            log.Trace("D3 {0} flagKey={1} noteKey={2} reject={3} correlation={4}",
                c.MessageName, target.Contains(Flag), target.Contains(Notes), reject, c.CorrelationId);
            if (reject) throw new InvalidPluginExecutionException("D3: Enter follow-up notes before saving.");
        }
    }
}
