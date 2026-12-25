using Application.DTO;
using Application.Interfaces;
using Domain.Entities;
using Microsoft.Extensions.Logging;

namespace Application.Services;

public class StepService(
    ILogger<StepService> logger, 
    IStepRepository stepRepository, 
    IBaseRepository<ProjectTypeDao> projectTypeRepository) 
    : IStepService
{
    

    public async Task<StepResponseDto?> CreateAsync(StepRequestDto stepResquestDto)
    {
        logger.LogInformation("Creating new Step");
        
        var newStepDao = new StepDao()
        {
            Label = stepResquestDto.Label,
            Description = stepResquestDto.Description,
            Duration = stepResquestDto.Duration,
            EndDate = stepResquestDto.EndDate,
            Rank = stepResquestDto.Rank,
            ProjectId = stepResquestDto.ProjectId,
            StartDate = stepResquestDto.StartDate,
            Status = stepResquestDto.Status,
        };
        
        var createdStep = await stepRepository.CreateAsync(newStepDao);
 
        
        return new StepResponseDto()
        {
            Id = createdStep.Id,
            Label = createdStep.Label,
            Description = createdStep.Description,
            Duration = createdStep.Duration,
            EndDate = createdStep.EndDate,
            StartDate = createdStep.StartDate,
            Rank = createdStep.Rank,
            Status = createdStep.Status,
        };
    }

    public async Task<StepResponseDto?> UpdateAsync(StepResponseDto stepResponseDto, int id)
    {
        logger.LogInformation("update Step {id}", id);
        var stepDao =  await stepRepository.GetByIdAsync(id);
        
        if (stepDao == null)
        {
            logger.LogInformation("No Step found");
            return null;
        }
        
        stepDao.Label = stepResponseDto.Label;
        stepDao.Description = stepResponseDto.Description;
        stepDao.Duration = stepResponseDto.Duration;
        stepDao.StartDate = stepResponseDto.StartDate;
        stepDao.EndDate = stepResponseDto.EndDate;
        stepDao.Rank = stepResponseDto.Rank;
        stepDao.Status = stepResponseDto.Status;
        
       await stepRepository.UpdateAsync(stepDao);
       
       return new StepResponseDto()
       {
           Id = stepDao.Id,
           Label = stepDao.Label,
           Description = stepDao.Description,
           Duration = stepDao.Duration,
           EndDate = stepDao.EndDate,
           StartDate = stepDao.StartDate,
           Rank = stepDao.Rank,
           Status = stepDao.Status,
       };
        
 }

    public async Task<bool> DeleteAsync(int id)
    {
        var stepDao = await stepRepository.GetByIdAsync(id);
        
        if (stepDao == null)
        {
            logger.LogInformation("No Step found");
            return false;
        }
        
        await stepRepository.DeleteAsync(stepDao.Id);
        return true;
    }

    public async Task<List<StepResponseDto>> GetStepsByProjectAsync(int projectId)
    {
        logger.LogInformation("Getting steps for project {ProjectId}", projectId);

        var stepsDao = await stepRepository.GetStepByProjectAsync(projectId);
        var stepDtos = stepsDao.Select(s => new StepResponseDto()
        {
            Id = s.Id,
            Label = s.Label,
            Description = s.Description,
            Duration = s.Duration,
            EndDate = s.EndDate,
            StartDate = s.StartDate,
            Rank = s.Rank,
            Status = s.Status,
        })
            .ToList();
        
        return stepDtos;
    }
    
   
}