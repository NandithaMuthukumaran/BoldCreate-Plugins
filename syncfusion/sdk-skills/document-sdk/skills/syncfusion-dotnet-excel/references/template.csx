#!/usr/bin/env dotnet-script
// All #r versions below must be bumped together (license keys are tied to the major version).
#r "nuget: Syncfusion.XlsIO.Net.Core, 35.2.15"
#r "nuget: Syncfusion.XlsIORenderer.Net.Core, 35.2.15"
#r "nuget: Syncfusion.Licensing, 35.2.15"

using System;
using System.IO;
using Syncfusion.XlsIO;
using Syncfusion.XlsIORenderer;
using Syncfusion.Pdf;
using Syncfusion.Drawing;

// Register Syncfusion License
var licenseKey = Environment.GetEnvironmentVariable("SYNCFUSION_LICENSE_KEY");
if (string.IsNullOrWhiteSpace(licenseKey))
{
    var licenseFile = Path.Combine(Directory.GetCurrentDirectory(), "SyncfusionLicense.txt");
    if (File.Exists(licenseFile))
    {
        licenseKey = File.ReadAllText(licenseFile).Trim();
    }
}
 
if (!string.IsNullOrWhiteSpace(licenseKey))
{
    Syncfusion.Licensing.SyncfusionLicenseProvider.RegisterLicense(licenseKey);
} 

try
{
    // *** INSERT OPERATION CODE HERE ***
    
    Console.WriteLine("SUCCESS: {output-file-path}");
}
catch (Exception ex)
{
    Console.Error.WriteLine($"ERROR: {ex.Message}");
    Environment.Exit(1);
}
