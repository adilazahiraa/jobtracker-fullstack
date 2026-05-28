namespace JobTrackerAPI.DTOs;

public class CreateSilentWinDto
{
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = "-";
    public DateTime AchievementDate { get; set; } = DateTime.UtcNow;
    public int UserId { get; set; }
}