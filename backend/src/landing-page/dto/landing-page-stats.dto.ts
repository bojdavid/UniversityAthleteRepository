import { ApiProperty } from '@nestjs/swagger';

export class SportStatItemDto {
    @ApiProperty({ description: 'Sport division name', example: 'Football' })
    name: string;

    @ApiProperty({ description: 'Number of active athletes in this sport', example: 420 })
    athleteCount: number;
}

export class LandingPageStatsDto {
    @ApiProperty({ description: 'Total registered student-athletes count', example: 1240 })
    athletes: number;

    @ApiProperty({ description: 'Total verified student-athlete records count', example: 1200 })
    verifiedRecords: number;

    @ApiProperty({ description: 'Percentage of verified records', example: 100 })
    verifiedPercentage: number;

    @ApiProperty({ description: 'Total active varsity sports codes', example: 18 })
    sports: number;

    @ApiProperty({
        description: 'Breakdown of athlete counts per sport division',
        type: [SportStatItemDto],
    })
    sportsStats: SportStatItemDto[];
}
