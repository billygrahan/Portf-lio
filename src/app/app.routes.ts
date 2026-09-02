import { Routes } from '@angular/router';
import { AppRoutes } from '../enums/routes-data.enum';
import { HomeComponent } from './pages/home/home.component';
import { ErrorComponent } from './pages/error/error.component';
import { ProjectsComponent } from './pages/projects/projects.component';
import { ExperienceComponent } from './pages/experience/experience.component';
import { EducationComponent } from './pages/education/education.component';
import { AchievementsComponent } from './pages/achievements/achievements.component';
import { ProjectDetailComponent } from './pages/project-detail/project-detail.component';
import { AchievementDetailComponent } from './pages/achievement-detail/achievement-detail.component';

export const routes: Routes = [
    {
        path: AppRoutes.HOME,
        component: HomeComponent,
        title: `Billy Grahan Portfolio`,
    },
    {
        path: AppRoutes.PROJECTS,
        component: ProjectsComponent,
        title: `Projects | Billy Grahan Portfolio`,
    },
    {
        path: AppRoutes.EXPERIENCE,
        component: ExperienceComponent,
        title: `Experience | Billy Grahan Portfolio`,
    },
    {
        path: AppRoutes.EDUCATION,
        component: EducationComponent,
        title: `Education | Billy Grahan Portfolio`,
    },
    {
        path: AppRoutes.ACHIEVEMENTS,
        component: AchievementsComponent,
        title: `Achievements | Billy Grahan Portfolio`,
    },
    {
        path: AppRoutes.ACHIEVEMENT_DETAIL,
        component: AchievementDetailComponent,
        title: `Achievement | Billy Grahan Portfolio`,
    },
    {
        path: AppRoutes.PROJECT_DETAIL,
        component: ProjectDetailComponent,
        title: `Project | Billy Grahan Portfolio`,
    },
    {
        path: "**",
        redirectTo: AppRoutes.ERROR,
    },
    {
        path: AppRoutes.ERROR,
        component: ErrorComponent,
        title: `Error | Billy Grahan Portfolio`,
    }
];
