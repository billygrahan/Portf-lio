import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AppConfig } from '../../../enums/app-data';
import { AppRoutes } from '../../../enums/routes-data.enum';
import { Project } from '../../../interfaces/project.interface';
import { GlobalStatsService } from '../../services/global-stats/global-stats.service';

@Component({
    selector: 'app-achievement-detail',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './achievement-detail.component.html',
    styleUrl: './achievement-detail.component.scss'
})
export class AchievementDetailComponent implements OnInit {
    public achievement?: Project;

    constructor(
        private _route: ActivatedRoute,
        private _router: Router,
        private _globalStats: GlobalStatsService,
    ) {
        this._globalStats.setCanonicalUrl(AppRoutes.ACHIEVEMENTS);
    }

    ngOnInit(): void {
        const slug = this._route.snapshot.paramMap.get('slug');
        this.achievement = this.achievements.find((item) => this.toSlug(item.title) === slug || item.slug === slug);

        if (!this.achievement) {
            this._router.navigate([AppRoutes.ERROR]);
        }
    }

    private get achievements(): Project[] {
        return AppConfig.achievementsSections.flatMap((section) => section.entities);
    }

    private toSlug(value: string): string {
        return value.toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '');
    }
}