using Application.DTO;
using Application.Interfaces;
using Domain.Entities;
using Domain.Enums;
using Microsoft.Extensions.Logging;

namespace Application.Services;

public class ProjectService(ILogger<ProjectService> logger, IBaseRepository<ProjectDao> baseRepository, 
    IProjectRepository projectRepository, IStepRepository stepRepository, IBaseRepository<ProjectTypeDao> projectTypeRepository)
    :  IProjectService
{
    public async Task<List<ProjectResponseDto>> GetAllAsync(ProjectQueryDto projectQueryDto)
    {
        logger.LogInformation("Getting all Projects");
        var projects = await projectRepository.SearchAsync(projectQueryDto);
        
        if (!projects.Any())
        {
            logger.LogInformation("No Projects found");
            return new List<ProjectResponseDto>();
        }
        
        var project= projects.Select(p => new ProjectResponseDto
            {
                Id = p.Id,
                Label = p.Label,
                Description = p.Description,
                StartDate = p.StartDate,
                EndDate = p.EndDate,
                Status = p.Status,
                StepCount = p.StepList.Count,
                ActiveStepsCount = p.StepList.Count(step => step.Status == Status.InProgress),
                ProjectType = ProjectTypeMappingExtension.MapToProjectTypesDto(p.ProjectType)
            })
            .ToList();
        
        logger.LogInformation(
            "Service received {Count} projects for Status={Status}, Label={Label}",
            projects.Count, projectQueryDto.Status, projectQueryDto.Label);
        return project;
    }
    

    public async Task<ProjectResponseDto?> GetByIdAsync(int id)
    {
        logger.LogInformation("Getting Projects by id");
        var projectsDao = await baseRepository.GetByIdAsync(id);
        
        if (projectsDao == null)
        {
            logger.LogInformation("No Projects found");
            return null;
        }
        
        var stepList = await stepRepository.GetStepByProjectAsync(projectsDao.Id);
        
        return new ProjectResponseDto()
        {
            Id = projectsDao.Id,
            Label = projectsDao.Label,
            Status = projectsDao.Status,
            StartDate = projectsDao.StartDate,
            Description = projectsDao.Description,
            ProjectType =  ProjectTypeMappingExtension.MapToProjectTypesDto(projectsDao.ProjectType),
            StepCount =  stepList.Count,
            ActiveStepsCount = stepList.Count(step => step.Status == Status.InProgress),
        };
    }

    public async Task<ProjectResponseDto?> CreateAsync(ProjectRequestDto projectDto)
    {
        logger.LogInformation("Creating new Project");
        
        var projectType = await projectTypeRepository.GetByIdAsync(projectDto.ProjectTypeId);

        
        ProjectDao newProjectDao = new ProjectDao()
        {
            Label = projectDto.Label.ToLowerInvariant(),
            StartDate = projectDto.StartDate,
            EndDate = projectDto.EndDate,
            Description = projectDto.Description,
            Status = projectDto.Status,
            ProjectTypeId = projectDto.ProjectTypeId,
            ProjectType = projectType
        };
        
        var createdProject = await baseRepository.CreateAsync(newProjectDao);
        
        if (createdProject.ProjectType == null)
        {
            throw new ArgumentException(
                $"Project type {projectDto.ProjectTypeId} does not exist.",
                nameof(projectDto));
        }

        return new ProjectResponseDto()
        {
            Id = createdProject.Id,
            Label = createdProject.Label,
            StartDate = createdProject.StartDate,
            EndDate = createdProject.EndDate,
            Description = createdProject.Description,
            Status = createdProject.Status,
            ProjectType = ProjectTypeMappingExtension.MapToProjectTypesDto(createdProject.ProjectType)
        };
    }

    public async Task<ProjectResponseDto?> UpdateAsync(ProjectRequestDto projectDto)
    {
        var projectDao = await baseRepository.GetByIdAsync(projectDto.Id);
        if(projectDao == null)
        {
            logger.LogInformation("No Projects found");
            return null;
        }
        
        projectDao.Label = projectDto.Label.ToLowerInvariant();
        projectDao.Description = projectDto.Description;
        projectDao.ProjectTypeId = projectDto.ProjectTypeId;
        projectDao.Status = projectDto.Status;
        projectDao.StartDate = projectDto.StartDate;
        projectDao.EndDate = projectDto.EndDate;
        
        var updatedProject = await baseRepository.UpdateAsync(projectDao);
        
        return new ProjectResponseDto
        {
            Id = updatedProject!.Id,
            Label = updatedProject.Label,
            StartDate = updatedProject.StartDate,
            Status = updatedProject.Status,
            EndDate = updatedProject.EndDate,
            Description = updatedProject.Description,
            ProjectType = ProjectTypeMappingExtension.MapToProjectTypesDto(updatedProject.ProjectType),
            StepCount =  updatedProject.StepList.Count,
            ActiveStepsCount = updatedProject.StepList.Count(step => step.Status == Status.InProgress),
        };
    }


    
    
    public async Task<bool> DeleteAsync(int id)
    {
        var projectDao = await baseRepository.GetByIdAsync(id);
        
        if (projectDao == null)
        {
            logger.LogInformation("No Projects found");
            return false;
        }
        
        await baseRepository.DeleteAsync(projectDao.Id);
        return true;
    }
    
    
    
}