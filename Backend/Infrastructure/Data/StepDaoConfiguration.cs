using Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Infrastructure.Data;

public class StepDaoConfiguration: IEntityTypeConfiguration<StepDao>
{
    public void Configure(EntityTypeBuilder<StepDao> builder)
    {
        builder.Property(p => p.Status)
            .HasConversion<string>()
            .IsRequired();
    }
}