using System.Text.Json.Serialization;

namespace JobTrackerAPI.Models;

public class InterviewPrep
{
    public int Id { get; set; }

    public string Questions { get; set; } = "-";
    public string ShortAnswer { get; set; } = "-";
    public string ThingsToStudy { get; set; } = "-";
    public string FollowUp { get; set; } = "-";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public int JobApplicationId { get; set; }

    [JsonIgnore]
    public JobApplication? JobApplication { get; set; }
}