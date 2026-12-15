<script setup lang="ts">
import type { Props } from '@/pages/works/index.server'
import IconAlertTriangle from '~icons/tabler/alert-triangle'
import IconArchiveOff from '~icons/tabler/archive-off'
import IconUserSearch from '~icons/tabler/user-search'
import ContentPagination from '@/components/ContentPagination.vue'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Skeleton } from '@/components/ui/skeleton'
import WorkArchiveFilters from '@/pages/works/_components/ArchiveFilters.vue'
import WorkHero from '@/pages/works/_components/Hero.vue'
import WorkList from '@/pages/works/_components/List.vue'

defineProps<Props>()
</script>

<template>
    <main>
        <WorkHero />

        <section v-if="pending" aria-label="正在加载作品">
            <div class="flex flex-wrap items-center gap-6 border-b border-default pb-2">
                <Skeleton class="h-5 w-20" />
                <Skeleton class="h-5 w-24" />
                <Skeleton class="h-5 w-28" />
            </div>

            <div class="mt-10 mb-8 md:mt-16 md:mb-10">
                <div class="mb-6">
                    <Skeleton class="h-4 w-24" />
                </div>
                <div class="grid gap-5 md:grid-cols-2">
                    <div v-for="index in 4" :key="index" class="ch-panel flex flex-col justify-between p-6 sm:p-7">
                        <div class="min-w-0">
                            <Skeleton class="h-4 w-16" />
                            <Skeleton class="mt-2 h-7 w-3/5" />
                            <div class="mt-3 space-y-2">
                                <Skeleton class="h-4 w-full" />
                                <Skeleton class="h-4 w-4/5" />
                            </div>
                            <Skeleton class="mt-4 h-6 w-36" />
                        </div>
                        <div class="mt-6 flex items-center justify-between border-t border-default pt-4">
                            <div class="flex items-center gap-3">
                                <Skeleton class="size-10 shrink-0" />
                                <div class="space-y-1.5">
                                    <Skeleton class="h-4 w-20" />
                                    <Skeleton class="h-3.5 w-28" />
                                </div>
                            </div>
                            <Skeleton class="size-5" />
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <Alert
            v-else-if="error"
            class="my-20"
            variant="destructive"
        >
            <IconAlertTriangle aria-hidden="true" />
            <AlertTitle>作品加载失败</AlertTitle>
            <AlertDescription>刷新页面重试。</AlertDescription>
        </Alert>

        <Empty
            v-else-if="!archive.works.length"
            class="my-20"
        >
            <EmptyHeader>
                <EmptyMedia variant="icon">
                    <IconArchiveOff aria-hidden="true" />
                </EmptyMedia>
                <EmptyTitle>暂无团队作品</EmptyTitle>
                <EmptyDescription>作品整理中。</EmptyDescription>
            </EmptyHeader>
        </Empty>

        <template v-else>
            <WorkArchiveFilters
                :creators="archive.creators"
                :works="archive.works"
                :active-author="activeAuthor"
                :result-count="filteredWorks.length"
            />

            <Empty
                v-if="!filteredWorks.length"
                class="my-20"
            >
                <EmptyHeader>
                    <EmptyMedia variant="icon">
                        <IconUserSearch aria-hidden="true" />
                    </EmptyMedia>
                    <EmptyTitle>没有匹配的作品</EmptyTitle>
                    <EmptyDescription>试试其他成员，或清除筛选。</EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                    <Button to="/works" variant="outline">
                        清除筛选
                    </Button>
                </EmptyContent>
            </Empty>

            <template v-else>
                <WorkList
                    :works="paginated"
                    :creators="archive.creators"
                    :total="filteredWorks.length"
                />
                <ContentPagination
                    :page="currentPage"
                    :page-size="pageSize"
                    :total="filteredWorks.length"
                    base-path="/works"
                    :query="paginationQuery"
                />
            </template>
        </template>
    </main>
</template>
