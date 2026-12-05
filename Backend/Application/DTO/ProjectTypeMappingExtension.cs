using Domain.Entities;

namespace Application.DTO;

public static class ProjectTypeMappingExtension
{
    public static ProjectTypeDto? MapToProjectTypesDto(ProjectTypeDao projectTypeDao)
    {
        return new ProjectTypeDto()
        {
            Id = projectTypeDao.Id,
            Label = projectTypeDao.Label,
            ProjectTypeColor = projectTypeDao.ProjectTypeColor,
        };
    }
}