using Sxl;
using System.Text.Json.Nodes;
var root = args.Length == 1 ? args[0] : "examples";
var count = 0;
foreach (var file in Directory.EnumerateFiles(root, "data.sxl", SearchOption.AllDirectories).OrderBy(x => x, StringComparer.Ordinal))
{
    var source = SxlCodec.FromJson(File.ReadAllText(Path.Combine(Path.GetDirectoryName(file)!, "source.json")));
    var actual = SxlCodec.Parse(File.ReadAllText(file));
    if (!source.SemanticEquals(actual)) throw new Exception($"Semantic mismatch: {file}");
    if (!source.SemanticEquals(SxlCodec.Parse(SxlCodec.Stringify(actual)))) throw new Exception($"Round trip mismatch: {file}");
    count++;
}
if (count == 0) throw new Exception("No examples found");
Console.WriteLine($"Validated {count} examples with independent .NET SDK");

var generatedPath = "training/generated-fixtures.json";
if (File.Exists(generatedPath))
{
    var fixtures = JsonNode.Parse(File.ReadAllText(generatedPath))!.AsArray();
    if (fixtures.Count != 200) throw new Exception("Unexpected generated fixture count");
    foreach (var fixture in fixtures)
    {
        var actual = SxlCodec.Parse(fixture!["sxl"]!.GetValue<string>());
        if (!actual.SemanticEquals(SxlCodec.FromJson(fixture["value"]?.ToJsonString() ?? "null"))) throw new Exception("Generated semantic mismatch");
    }
    Console.WriteLine($"Validated {fixtures.Count} generated fixtures");
}
else if (Environment.GetEnvironmentVariable("CI") == "true") throw new Exception("Missing generated fixtures");

var canonicalPath = "training/generated-canonical.json";
if (File.Exists(canonicalPath))
{
    var vectors = JsonNode.Parse(File.ReadAllText(canonicalPath))!.AsArray();
    if (vectors.Count != 225) throw new Exception("Unexpected canonical fixture count");
    foreach (var vector in vectors)
    {
        var actual = SxlCodec.Canonicalize(SxlCodec.Parse(vector!["sxl"]!.GetValue<string>()));
        var hex = Convert.ToHexString(new System.Text.UTF8Encoding(false,true).GetBytes(actual));
        if (hex != vector["hex"]!.GetValue<string>()) throw new Exception($"Canonical byte mismatch: {vector["id"]}");
    }
    Console.WriteLine($"Validated {vectors.Count} cross-SDK canonical byte comparisons");
}
else if (Environment.GetEnvironmentVariable("CI") == "true") throw new Exception("Missing canonical fixtures");

var native = JsonNode.Parse(File.ReadAllText("native-examples/records.json"))!.AsArray();
if (native.Count != 4) throw new Exception("Unexpected native example count");
foreach (var row in native)
{
    var value = SxlCodec.Parse(row!["sxl"]!.GetValue<string>());
    var expected = row["canonical"]!.GetValue<string>();
    if (SxlCodec.Canonicalize(value, SxlCodec.NativeCanonicalProfile) != expected ||
        SxlCodec.Canonicalize(SxlCodec.Parse(SxlCodec.Stringify(value)), SxlCodec.NativeCanonicalProfile) != expected)
        throw new Exception("Native fidelity mismatch: " + row["id"]);
    try { SxlCodec.ToJson(value); throw new Exception("Native JSON export unexpectedly succeeded"); }
    catch (SxlNativeJsonException) { }
}
Console.WriteLine($"Validated {native.Count} native examples");
