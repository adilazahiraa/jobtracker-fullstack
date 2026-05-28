using JobTrackerAPI.Data;
using JobTrackerAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace JobTrackerAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class WishlistsController : ControllerBase
{
    private readonly AppDbContext _context;

    public WishlistsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var data = await _context.Wishlists
            .OrderByDescending(x => x.CreatedAt)
            .Select(x => new
            {
                x.Id,
                x.Company,
                x.Position,
                x.Location,
                x.Reason,
                x.Priority,
                x.CreatedAt,
                x.UserId
            })
            .ToListAsync();

        return Ok(data);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var wishlist = await _context.Wishlists
            .Where(x => x.Id == id)
            .Select(x => new
            {
                x.Id,
                x.Company,
                x.Position,
                x.Location,
                x.Reason,
                x.Priority,
                x.CreatedAt,
                x.UserId
            })
            .FirstOrDefaultAsync();

        if (wishlist == null)
        {
            return NotFound(new { message = "Wishlist not found" });
        }

        return Ok(wishlist);
    }

    [HttpPost]
    public async Task<IActionResult> Create(Wishlist wishlist)
    {
        wishlist.CreatedAt = DateTime.UtcNow;

        _context.Wishlists.Add(wishlist);
        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Wishlist created",
            data = wishlist
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, Wishlist updated)
    {
        var wishlist = await _context.Wishlists.FindAsync(id);

        if (wishlist == null)
        {
            return NotFound(new { message = "Wishlist not found" });
        }

        wishlist.Company = updated.Company;
        wishlist.Position = updated.Position;
        wishlist.Location = updated.Location;
        wishlist.Reason = updated.Reason;
        wishlist.Priority = updated.Priority;
        wishlist.UserId = updated.UserId;

        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Wishlist updated successfully",
            data = wishlist
        });
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var wishlist = await _context.Wishlists.FindAsync(id);

        if (wishlist == null)
        {
            return NotFound(new { message = "Wishlist not found" });
        }

        _context.Wishlists.Remove(wishlist);
        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Deleted successfully"
        });
    }
}