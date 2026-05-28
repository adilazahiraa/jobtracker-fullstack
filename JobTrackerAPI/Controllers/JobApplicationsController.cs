using JobTrackerAPI.Data;
using JobTrackerAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace JobTrackerAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class JobApplicationsController : ControllerBase
{
    private readonly AppDbContext _context;

    public JobApplicationsController(AppDbContext context)
    {
        _context = context;
    }

    // GET: api/jobapplications
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var applications = await _context.JobApplications
            .OrderByDescending(a => a.CreatedAt)
            .ToListAsync();

        return Ok(applications);
    }

    // GET: api/jobapplications/5
    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var application = await _context.JobApplications
            .Include(a => a.InterviewPreps)
            .Include(a => a.MoodReflections)
            .FirstOrDefaultAsync(a => a.Id == id);

        if (application == null)
        {
            return NotFound(new { message = "Application not found" });
        }

        return Ok(application);
    }

    // POST: api/jobapplications
    [HttpPost]
    public async Task<IActionResult> Create(JobApplication application)
    {
        application.CreatedAt = DateTime.UtcNow;

        _context.JobApplications.Add(application);
        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Application created successfully",
            data = application
        });
    }

    // PUT: api/jobapplications/5
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, JobApplication updatedApplication)
    {
        var application = await _context.JobApplications.FindAsync(id);

        if (application == null)
        {
            return NotFound(new { message = "Application not found" });
        }

        application.Company = updatedApplication.Company;
        application.Position = updatedApplication.Position;
        application.WorkLocation = updatedApplication.WorkLocation;
        application.AppliedDate = updatedApplication.AppliedDate;
        application.InterviewDate = updatedApplication.InterviewDate;
        application.Status = updatedApplication.Status;
        application.ApplyVia = updatedApplication.ApplyVia;
        application.Notes = updatedApplication.Notes;
        application.UserId = updatedApplication.UserId;

        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Application updated successfully",
            data = application
        });
    }

    // DELETE: api/jobapplications/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var application = await _context.JobApplications.FindAsync(id);

        if (application == null)
        {
            return NotFound(new { message = "Application not found" });
        }

        _context.JobApplications.Remove(application);
        await _context.SaveChangesAsync();

        return Ok(new { message = "Application deleted successfully" });
    }
}