using System.Text.Json.Serialization;

namespace JobTrackerAPI.Models;

public class MoodReflection
{
    public int Id { get; set; }

    public string Mood { get; set; } = "Calm";
    public string EnergyLevel { get; set; } = "Medium";
    public string Reflection { get; set; } = "-";
    public string WhatILearned { get; set; } = "-";
    public string NextImprovement { get; set; } = "-";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public int? JobApplicationId { get; set; }

    [JsonIgnore]
    public JobApplication? JobApplication { get; set; }
}