using JobTrackerAPI.Data;
using JobTrackerAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace JobTrackerAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MoodReflectionsController : ControllerBase
{
    private readonly AppDbContext _context;

    public MoodReflectionsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var data = await _context.MoodReflections
            .Include(x => x.JobApplication)
            .OrderByDescending(x => x.CreatedAt)
            .Select(x => new
            {
                x.Id,
                x.Mood,
                x.EnergyLevel,
                x.Reflection,
                x.WhatILearned,
                x.NextImprovement,
                x.CreatedAt,
                x.JobApplicationId,
                JobApplication = x.JobApplication == null ? null : new
                {
                    x.JobApplication.Id,
                    x.JobApplication.Company,
                    x.JobApplication.Position,
                    x.JobApplication.Status
                }
            })
            .ToListAsync();

        return Ok(data);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var reflection = await _context.MoodReflections
            .Include(x => x.JobApplication)
            .Where(x => x.Id == id)
            .Select(x => new
            {
                x.Id,
                x.Mood,
                x.EnergyLevel,
                x.Reflection,
                x.WhatILearned,
                x.NextImprovement,
                x.CreatedAt,
                x.JobApplicationId,
                JobApplication = x.JobApplication == null ? null : new
                {
                    x.JobApplication.Id,
                    x.JobApplication.Company,
                    x.JobApplication.Position,
                    x.JobApplication.Status
                }
            })
            .FirstOrDefaultAsync();

        if (reflection == null)
        {
            return NotFound(new { message = "Mood reflection not found" });
        }

        return Ok(reflection);
    }

    [HttpPost]
    public async Task<IActionResult> Create(MoodReflection reflection)
    {
        reflection.CreatedAt = DateTime.UtcNow;

        _context.MoodReflections.Add(reflection);
        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Mood reflection created",
            data = reflection
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, MoodReflection updated)
    {
        var reflection = await _context.MoodReflections.FindAsync(id);

        if (reflection == null)
        {
            return NotFound(new { message = "Mood reflection not found" });
        }

        reflection.Mood = updated.Mood;
        reflection.EnergyLevel = updated.EnergyLevel;
        reflection.Reflection = updated.Reflection;
        reflection.WhatILearned = updated.WhatILearned;
        reflection.NextImprovement = updated.NextImprovement;
        reflection.JobApplicationId = updated.JobApplicationId;

        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Mood reflection updated successfully",
            data = reflection
        });
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var reflection = await _context.MoodReflections.FindAsync(id);

        if (reflection == null)
        {
            return NotFound(new { message = "Mood reflection not found" });
        }

        _context.MoodReflections.Remove(reflection);
        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Deleted successfully"
        });
    }
}