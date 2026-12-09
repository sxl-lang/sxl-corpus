using Sxl;
using System.Text.Json.Nodes;
var root = args.Length == 1 ? args[0] : "examples";
var count = 0;
foreach (var file in Directory.EnumerateFiles(root, "data.sxl", SearchOption.AllDirectories).OrderBy(x => x, StringComparer.Ordinal))
{
    var source = JsonNode.Parse(File.ReadAllText(Path.Combine(Path.GetDirectoryName(file)!, "source.json")));
    var actual = SxlCodec.Parse(File.ReadAllText(file));
    if (!JsonNode.DeepEquals(source, actual)) throw new Exception($"Semantic mismatch: {file}");
    if (!JsonNode.DeepEquals(source, SxlCodec.Parse(SxlCodec.Stringify(actual)))) throw new Exception($"Round trip mismatch: {file}");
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
        if (!JsonNode.DeepEquals(actual, fixture["value"])) throw new Exception("Generated semantic mismatch");
    }
    Console.WriteLine($"Validated {fixtures.Count} generated fixtures");
}
else if (Environment.GetEnvironmentVariable("CI") == "true") throw new Exception("Missing generated fixtures");
