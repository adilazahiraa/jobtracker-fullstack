namespace JobTrackerAPI.DTOs;

public class CreateJobApplicationDto
{
    public string Company { get; set; } = string.Empty;
    public string Position { get; set; } = string.Empty;
    public string WorkLocation { get; set; } = "-";
    public DateTime AppliedDate { get; set; }
    public DateTime? InterviewDate { get; set; }
    public string Status { get; set; } = "Applied";
    public string ApplyVia { get; set; } = "Unknown";
    public string Notes { get; set; } = "-";
    public int UserId { get; set; }
}