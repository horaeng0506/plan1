'use client';

/**
 * 카테고리 이름 표시 i18n 헬퍼 (Stage 5).
 *
 * DB 시드 기본 카테고리는 name '기본'(레거시 'default')으로 저장 → 표시 시점에 locale 별
 * 자연어로 매핑. 사용자가 직접 만든 카테고리는 입력 그대로 표시 (locale 무관).
 * (대장 2026-07-03: 시드 name 'default'→'기본'·색 #5AC8FA 로 변경. 모바일 앱은 raw name
 *  노출이라 '기본'으로 보이게 하려면 DB name 자체가 '기본'이어야 함. 레거시 'default' 도 계속 매핑.)
 *
 * Track 1 fix (2026-04-29): id 기반 매칭(`'cat-default'`) → name 기반('default') 전환.
 * categories.ts listCategories 가 user별 unique id (`cat-${randomUUID()}`) 로 시드하므로
 * id 매칭 불가. (user_id, name) UNIQUE INDEX 가 'default' name 중복을 막아 정확.
 */

import {useTranslations} from 'next-intl';
import type {Category} from './domain/types';

export function useCategoryDisplay(): (c: Category) => string {
  const t = useTranslations();
  return (c: Category): string => {
    // 시드 기본 카테고리(현 '기본' · 레거시 'default') → locale 별 표시. (대장 2026-07-03: 시드 '기본'으로 rename)
    if (c.name === '기본' || c.name === 'default') return t('category.defaultName');
    return c.name;
  };
}
