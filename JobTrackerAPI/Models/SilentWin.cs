using System.Text.Json.Serialization;

namespace JobTrackerAPI.Models;

public class SilentWin
{
    public int Id { get; set; }

    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = "-";
    public DateTime AchievementDate { get; set; } = DateTime.UtcNow;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public int UserId { get; set; }

    [JsonIgnore]
    public User? User { get; set; }
}