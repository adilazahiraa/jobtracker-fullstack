namespace JobTrackerAPI.DTOs;

public class CreateWishlistDto
{
    public string Company { get; set; } = string.Empty;
    public string Position { get; set; } = string.Empty;
    public string Location { get; set; } = "-";
    public string Reason { get; set; } = "-";
    public string Priority { get; set; } = "Medium";
    public int UserId { get; set; }
}