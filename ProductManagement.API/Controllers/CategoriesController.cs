using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProductManagement.API.Data;
using ProductManagement.API.Models;

namespace ProductManagement.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CategoriesController(ApplicationDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Category>>> GetAll() =>
        Ok(await db.Categories.AsNoTracking().OrderBy(c => c.CategoryName).ToListAsync());

    [HttpGet("{id:int}")]
    public async Task<ActionResult<Category>> GetById(int id)
    {
        var category = await db.Categories.FindAsync(id);
        return category is null ? NotFound() : Ok(category);
    }

    [HttpPost]
    public async Task<ActionResult<Category>> Create(Category input)
    {
        if (await db.Categories.AnyAsync(c => c.CategoryName == input.CategoryName))
            return Conflict(new { message = "Category name already exists." });
        input.CategoryId = 0;
        db.Categories.Add(input);
        await db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = input.CategoryId }, input);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, Category input)
    {
        var category = await db.Categories.FindAsync(id);
        if (category is null) return NotFound();
        if (await db.Categories.AnyAsync(c => c.CategoryId != id && c.CategoryName == input.CategoryName))
            return Conflict(new { message = "Category name already exists." });
        category.CategoryName = input.CategoryName;
        category.Description = input.Description;
        await db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var category = await db.Categories.FindAsync(id);
        if (category is null) return NotFound();
        if (await db.Products.AnyAsync(p => p.CategoryId == id))
            return Conflict(new { message = "Delete or move this category's products first." });
        db.Categories.Remove(category);
        await db.SaveChangesAsync();
        return NoContent();
    }
}
