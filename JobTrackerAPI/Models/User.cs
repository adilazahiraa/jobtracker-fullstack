using System.Text.Json.Serialization;

namespace JobTrackerAPI.Models;

public class User
{
    public int Id { get; set; }

    public string FullName { get; set; } = string.Empty;

    public string Email { get; set; } = string.Empty;

    [JsonIgnore]
    public string PasswordHash { get; set; } = string.Empty;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    [JsonIgnore]
    public ICollection<JobApplication>? JobApplications { get; set; }

    [JsonIgnore]
    public ICollection<Wishlist>? Wishlists { get; set; }

    [JsonIgnore]
    public ICollection<SilentWin>? SilentWins { get; set; }
}