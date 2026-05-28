using Microsoft.EntityFrameworkCore;
using JobTrackerAPI.Models;

namespace JobTrackerAPI.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options)
    {
    }

    public DbSet<User> Users => Set<User>();

    public DbSet<JobApplication> JobApplications => Set<JobApplication>();

    public DbSet<InterviewPrep> InterviewPreps => Set<InterviewPrep>();

    public DbSet<MoodReflection> MoodReflections => Set<MoodReflection>();

    public DbSet<Wishlist> Wishlists => Set<Wishlist>();

    public DbSet<SilentWin> SilentWins => Set<SilentWin>();
}