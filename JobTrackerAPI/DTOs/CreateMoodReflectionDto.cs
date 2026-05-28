namespace JobTrackerAPI.DTOs;

public class CreateMoodReflectionDto
{
    public string Mood { get; set; } = "Calm";
    public string EnergyLevel { get; set; } = "Medium";
    public string Reflection { get; set; } = "-";
    public string WhatILearned { get; set; } = "-";
    public string NextImprovement { get; set; } = "-";
    public int? JobApplicationId { get; set; }
}