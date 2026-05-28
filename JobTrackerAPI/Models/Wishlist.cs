using System.Text.Json.Serialization;

namespace JobTrackerAPI.Models;

public class Wishlist
{
    public int Id { get; set; }

    public string Company { get; set; } = string.Empty;
    public string Position { get; set; } = string.Empty;
    public string Location { get; set; } = "-";
    public string Reason { get; set; } = "-";
    public string Priority { get; set; } = "Medium";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public int UserId { get; set; }

    [JsonIgnore]
    public User? User { get; set; }
}