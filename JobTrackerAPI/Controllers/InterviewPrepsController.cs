using JobTrackerAPI.Data;
using JobTrackerAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace JobTrackerAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class InterviewPrepsController : ControllerBase
{
    private readonly AppDbContext _context;

    public InterviewPrepsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var data = await _context.InterviewPreps
            .Include(x => x.JobApplication)
            .OrderByDescending(x => x.CreatedAt)
            .Select(x => new
            {
                x.Id,
                x.Questions,
                x.ShortAnswer,
                x.ThingsToStudy,
                x.FollowUp,
                x.CreatedAt,
                x.JobApplicationId,
                JobApplication = new
                {
                    x.JobApplication!.Id,
                    x.JobApplication.Company,
                    x.JobApplication.Position,
                    x.JobApplication.InterviewDate,
                    x.JobApplication.WorkLocation,
                    x.JobApplication.Status
                }
            })
            .ToListAsync();

        return Ok(data);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var prep = await _context.InterviewPreps
            .Include(x => x.JobApplication)
            .Where(x => x.Id == id)
            .Select(x => new
            {
                x.Id,
                x.Questions,
                x.ShortAnswer,
                x.ThingsToStudy,
                x.FollowUp,
                x.CreatedAt,
                x.JobApplicationId,
                JobApplication = new
                {
                    x.JobApplication!.Id,
                    x.JobApplication.Company,
                    x.JobApplication.Position,
                    x.JobApplication.InterviewDate,
                    x.JobApplication.WorkLocation,
                    x.JobApplication.Status
                }
            })
            .FirstOrDefaultAsync();

        if (prep == null)
        {
            return NotFound(new { message = "Interview prep not found" });
        }

        return Ok(prep);
    }

    [HttpPost]
    public async Task<IActionResult> Create(InterviewPrep prep)
    {
        prep.CreatedAt = DateTime.UtcNow;

        _context.InterviewPreps.Add(prep);
        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Interview prep created",
            data = prep
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, InterviewPrep updated)
    {
        var prep = await _context.InterviewPreps.FindAsync(id);

        if (prep == null)
        {
            return NotFound(new { message = "Interview prep not found" });
        }

        prep.Questions = updated.Questions;
        prep.ShortAnswer = updated.ShortAnswer;
        prep.ThingsToStudy = updated.ThingsToStudy;
        prep.FollowUp = updated.FollowUp;
        prep.JobApplicationId = updated.JobApplicationId;

        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Interview prep updated successfully",
            data = prep
        });
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var prep = await _context.InterviewPreps.FindAsync(id);

        if (prep == null)
        {
            return NotFound(new { message = "Interview prep not found" });
        }

        _context.InterviewPreps.Remove(prep);
        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Deleted successfully"
        });
    }
}