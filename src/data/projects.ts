// 새 프로젝트를 추가하려면 이 배열에 항목을 하나 추가하면 됩니다.
// 그룹 안에서는 배열 순서대로, 그룹끼리는 PROJECT_GROUPS 순서대로 표시됩니다.
import type { Locale } from '../i18n/config';

/** 그룹 제목. 배열 순서가 곧 화면에 나오는 순서입니다. */
export const PROJECT_GROUPS = [
	{ id: 'sports', label: { ko: '운동·스포츠', en: 'Sports & fitness' } },
	{ id: 'dance', label: { ko: '댄스', en: 'Dance' } },
	{ id: 'study', label: { ko: '공부·게임', en: 'Study & games' } },
	{ id: 'tools', label: { ko: '생활을 돕는 도구', en: 'Everyday tools' } },
] as const;

export type ProjectGroup = (typeof PROJECT_GROUPS)[number]['id'];

export interface Project {
	name: string;
	description: Record<Locale, string>;
	url: string;
	tags?: string[];
	/** 그룹을 안 적으면 맨 아래 '그 외'로 떨어집니다 — 깜빡해도 페이지는 안 깨집니다. */
	group?: ProjectGroup;
	/** 그룹 밖 맨 위에 따로 세울 항목 */
	featured?: boolean;
}

export const PROJECTS: Project[] = [
	{
		name: 'Tech Blog',
		description: {
			ko: 'AI 시스템, 웹 엔지니어링, 인프라 설계를 깊이 있게 다루는 기술 블로그.',
			en: 'A technical blog on AI systems, web engineering and infrastructure design.',
		},
		url: 'https://lleg.dev/',
		featured: true,
	},
	{
		name: 'Pickleball',
		description: {
			ko: '피클볼 샷과 기술을 상황별·레벨별로 정리한 영상 기반 학습 사이트.',
			en: 'Video-based drills for pickleball shots, sorted by situation and skill level.',
		},
		url: 'https://sehyunnoh.github.io/pickleball/',
		tags: ['pickleball'],
		group: 'sports',
	},
	{
		name: 'Basketball Handbook',
		description: {
			ko: '기본기부터 전략까지 농구 기술을 카테고리별로 모으고, 기술마다 핵심 설명과 영상 하나를 붙인 학습 사이트.',
			en: 'Basketball skills grouped by category, each with a short explanation and one hand-picked video.',
		},
		url: 'https://sehyunnoh.github.io/basketball/#/',
		tags: ['basketball'],
		group: 'sports',
	},
	{
		name: 'Calisthenics',
		description: {
			ko: '맨몸운동 기술을 단계별로 정리한 영상 기반 학습 사이트.',
			en: 'Video-based drills for calisthenics skills, sorted by progression.',
		},
		url: 'https://sehyunnoh.github.io/calisthenics/',
		group: 'sports',
	},
	{
		name: 'Volleyball Handbook',
		description: {
			ko: '배구 기술을 상황별·레벨별로 정리한 영상 기반 학습 사이트.',
			en: 'Video-based drills for volleyball skills, sorted by situation and skill level.',
		},
		url: 'https://sehyunnoh.github.io/volleyball/',
		tags: ['volleyball'],
		group: 'sports',
	},
	{
		name: 'Tap Steps',
		description: {
			ko: '탭댄스 스텝 연습을 도와주는 사이트.',
			en: 'A practice aid for tap dance steps.',
		},
		url: 'https://sehyunnoh.github.io/tap-dance/',
		tags: ['tapdance'],
		group: 'dance',
	},
	{
		name: 'Jump Rope',
		description: {
			ko: '줄넘기 기술을 단계별로 정리한 영상 기반 학습 사이트.',
			en: 'Video-based drills for jump rope skills, sorted by progression.',
		},
		url: 'https://sehyunnoh.github.io/jump-rope/',
		tags: ['jumprope'],
		group: 'sports',
	},
	{
		name: 'Games',
		description: {
			ko: '곱셈·나눗셈 연산과 악보 읽기를 연습하는 교육용 미니게임 모음.',
			en: 'Small educational games for practising multiplication, division and sight-reading.',
		},
		url: 'https://sehyunnoh.github.io/games/',
		group: 'study',
	},
	{
		name: 'Word Cards',
		description: {
			ko: '단어를 카드로 넘기며 외우는 영어 단어 학습 사이트.',
			en: 'A flashcard site for learning English vocabulary.',
		},
		url: 'https://sehyunnoh.github.io/word-cards/',
		group: 'study',
	},
	{
		name: 'Everything Explained',
		description: {
			ko: '변기, 엔진, 냉장고처럼 매일 쓰는 것들이 어떻게 동작하는지 단면도를 눌러 가며 배우는 인터랙티브 지식 사이트.',
			en: 'An interactive site for learning how everyday things like toilets, engines and fridges work, by tapping through cutaway diagrams.',
		},
		url: 'https://sehyunnoh.github.io/everything-explained/',
		group: 'study',
	},
	{
		name: 'Backbeat',
			description: {
				ko: '메트로놈, 8단계 레슨, 용어 사전으로 제로에서 시작해 드럼을 배우는 연습 도우미.',
				en: 'A practice companion for learning drums from zero: an eight-level course, a metronome and a glossary.',
			},
			url: 'https://sehyunnoh.github.io/backbeat/',
			group: 'study',
		},
		{
			name: 'Shuffle Lab',
		description: {
			ko: '하루 30분, 5단계 튜토리얼로 셔플 댄스 기초부터 짧은 루틴까지 익히는 연습 가이드.',
			en: 'A beginner practice guide for shuffle dance: five levels, 30 minutes a day, from basics to a short routine.',
		},
		url: 'https://sehyunnoh.github.io/shuffle-dance/',
		group: 'dance',
	},
	{
			name: 'Zumba at Home',
			description: {
				ko: '기본 스텝, 루틴, 메트로놈, 진도 기록으로 집에서 줌바 스타일 라틴 댄스를 배우는 사이트.',
				en: 'A home companion for learning Zumba-style Latin dance: basic steps, routines, a metronome and progress tracking.',
			},
			url: 'https://sehyunnoh.github.io/zumba-at-home/',
			group: 'dance',
		},
		{
			name: 'Dance Challenge Hub',
			description: {
				ko: '댄스 챌린지를 함께 배우고 촬영해 보는 사이트.',
				en: 'Dance challenges to learn and film together.',
			},
			url: 'https://sehyunnoh.github.io/dance-challenge/',
			group: 'dance',
		},
		{
			name: 'House Dance Practice',
			description: {
				ko: '기초부터 플로어 워크까지 하우스 댄스를 단계별로 배우는 사이트.',
				en: 'Learn house dance step by step, from foundations to floor work.',
			},
			url: 'https://sehyunnoh.github.io/house-dance/',
			group: 'dance',
		},
		{
		name: 'Acorn',
		description: {
			ko: '지금은 볼 시간이 없는 페이지를 버튼 하나로 담아두고, 여유 있을 때 꺼내 보는 나중에 읽기 서비스.',
			en: 'A read-it-later service: stash a page with one button, come back to it when you have time.',
		},
		url: 'https://acorn-liard.vercel.app/',
		group: 'tools',
	},
	{
		name: 'Homeboard',
		description: {
			ko: '자주 가는 사이트를 주제별 폴더로 정리하는 개인 북마크 대시보드.',
			en: 'A personal bookmark dashboard that files the sites you visit into topic folders.',
		},
		url: 'https://sehyunnoh.github.io/homeboard/',
		group: 'tools',
	},
	{
		name: 'Reminder',
		description: {
			ko: '주기적으로 교체하고 갱신해야 하는 것들을 제때 알려주는 리마인더 서비스.',
			en: 'Reminders for the things that need replacing or renewing on a schedule.',
		},
		url: 'https://reminder-sandy-two.vercel.app/',
		group: 'tools',
	},
	{
		name: 'Today Board',
		description: {
			ko: '매일 해야 할 일을 챙기는 데일리 체크리스트.',
			en: 'A daily checklist for keeping track of what to do each day.',
		},
		url: 'https://sehyunnoh.github.io/today-board/',
		group: 'tools',
	},
];
