namespace JobTrackerAPI.DTOs;

public class CreateInterviewPrepDto
{
    public string Questions { get; set; } = "-";
    public string ShortAnswer { get; set; } = "-";
    public string ThingsToStudy { get; set; } = "-";
    public string FollowUp { get; set; } = "-";
    public int JobApplicationId { get; set; }
}