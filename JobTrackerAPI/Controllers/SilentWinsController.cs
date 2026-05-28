using JobTrackerAPI.Data;
using JobTrackerAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace JobTrackerAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SilentWinsController : ControllerBase
{
    private readonly AppDbContext _context;

    public SilentWinsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var data = await _context.SilentWins
            .OrderByDescending(x => x.CreatedAt)
            .Select(x => new
            {
                x.Id,
                x.Title,
                x.Description,
                x.AchievementDate,
                x.CreatedAt,
                x.UserId
            })
            .ToListAsync();

        return Ok(data);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var win = await _context.SilentWins
            .Where(x => x.Id == id)
            .Select(x => new
            {
                x.Id,
                x.Title,
                x.Description,
                x.AchievementDate,
                x.CreatedAt,
                x.UserId
            })
            .FirstOrDefaultAsync();

        if (win == null)
        {
            return NotFound(new { message = "Silent win not found" });
        }

        return Ok(win);
    }

    [HttpPost]
    public async Task<IActionResult> Create(SilentWin win)
    {
        win.CreatedAt = DateTime.UtcNow;

        _context.SilentWins.Add(win);
        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Silent win created",
            data = new
            {
                win.Id,
                win.Title,
                win.Description,
                win.AchievementDate,
                win.CreatedAt,
                win.UserId
            }
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, SilentWin updated)
    {
        var win = await _context.SilentWins.FindAsync(id);

        if (win == null)
        {
            return NotFound(new { message = "Silent win not found" });
        }

        win.Title = updated.Title;
        win.Description = updated.Description;
        win.AchievementDate = updated.AchievementDate;
        win.UserId = updated.UserId;

        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Silent win updated successfully",
            data = new
            {
                win.Id,
                win.Title,
                win.Description,
                win.AchievementDate,
                win.CreatedAt,
                win.UserId
            }
        });
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var win = await _context.SilentWins.FindAsync(id);

        if (win == null)
        {
            return NotFound(new { message = "Silent win not found" });
        }

        _context.SilentWins.Remove(win);
        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Deleted successfully"
        });
    }
}