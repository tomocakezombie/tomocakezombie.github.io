// ゲーム版のコンテンツを読み取り専用で使う（段階1の一時的な仕組み）
// 段階2で共通のコンテンツパッケージへ移したら、このファイルは消す。
// ゲーム版だけの項目（quest・featured など）はここで捨て、通常版で使う項目だけを返す。
import { projects as legacyProjects } from '../../../src/pages/projects/_projects.mjs';

/** 通常版で使う作品の項目 */
export interface Project {
  slug: string;
  title: string;
  tech: string[];
  github: string;
  demo: string;
}

type LegacyProject = {
  slug: string;
  title: string;
  tech?: string[];
  github?: string;
  demo?: string;
};

export const projects: Project[] = (legacyProjects as LegacyProject[]).map((project) => ({
  slug: project.slug,
  title: project.title,
  tech: project.tech ?? [],
  github: project.github ?? '',
  demo: project.demo ?? '',
}));

/** ゲーム版の URL。通常版と同じパスに対応するページがある */
export const GAME_SITE = 'https://tomocakezombie.github.io';
