using System.Text.Json.Serialization;

namespace JobTrackerAPI.Models;

public class JobApplication
{
    public int Id { get; set; }

    public string Company { get; set; } = string.Empty;

    public string Position { get; set; } = string.Empty;

    public string WorkLocation { get; set; } = "-";

    public DateTime AppliedDate { get; set; }

    public DateTime? InterviewDate { get; set; }

    public string Status { get; set; } = "Applied";

    public string ApplyVia { get; set; } = "Unknown";

    public string Notes { get; set; } = "-";

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public int UserId { get; set; }

    [JsonIgnore]
    public User? User { get; set; }

    [JsonIgnore]
    public ICollection<InterviewPrep>? InterviewPreps { get; set; }

    [JsonIgnore]
    public ICollection<MoodReflection>? MoodReflections { get; set; }
}