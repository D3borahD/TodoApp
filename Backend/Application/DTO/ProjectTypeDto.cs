using Domain.Enums;

namespace Application.DTO;

public class ProjectTypeDto
{
    public int Id { get; set; }
    public required string Label { get; set; }
    public ProjectTypeColor ProjectTypeColor { get; set; }
}