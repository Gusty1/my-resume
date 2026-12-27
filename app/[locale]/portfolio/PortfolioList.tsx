'use client';

import NextImage from 'next/image';
import { IoLink } from 'react-icons/io5';
import { Badge, Button, Card, Group, SimpleGrid, Text } from '@mantine/core';
import classes from './PortfolioPage.module.css';

export interface PortfolioItem {
  title: string;
  description: string;
  altText: string;
  link: string;
  image: string;
  /** 使用的技術（專有名詞，不需翻譯） */
  tags: string[];
}

export interface PortfolioListProps {
  /** 依陣列順序顯示 */
  items: PortfolioItem[];
  /** 翻譯後的連結按鈕文字，由 Server Component 預先解析 */
  linkLabel: string;
}

/**
 * 作品列表（Client Component）
 * 翻譯資料由父層 Server Component 解析後透過 props 傳入。
 */
export default function PortfolioList({ items, linkLabel }: Readonly<PortfolioListProps>) {
  return (
    <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
      {items.map((item) => (
        <Card
          className={classes.card}
          shadow="sm"
          padding="lg"
          radius="md"
          withBorder
          key={item.title}
        >
          <Card.Section>
            {/* 固定高度容器確保所有卡片圖片區域一致，objectFit cover 填滿不留白 */}
            <div className={classes.imageWrapper}>
              <NextImage
                src={item.image}
                alt={item.altText}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                style={{ objectFit: 'cover' }}
              />
            </div>
          </Card.Section>

          <Group justify="space-between" mt="md" mb="xs">
            <Text fw={500} size="lg">
              {item.title}
            </Text>
          </Group>

          {/* 技術標籤：tt="none" 保留原始大小寫（如 Flutter、EF Core） */}
          <Group gap={6} mb="sm">
            {item.tags.map((tag) => (
              <Badge key={tag} variant="light" color="gray" radius="sm" tt="none">
                {tag}
              </Badge>
            ))}
          </Group>

          {/* flex: 1 讓描述區塊撐開，把按鈕推到卡片底部 */}
          <Text size="sm" c="dimmed" lineClamp={4} style={{ flex: 1 }}>
            {item.description || '...'}
          </Text>

          {item.link && (
            <Button
              component="a"
              href={item.link}
              target="_blank"
              variant="light"
              fullWidth
              mt="sm"
              radius="md"
              leftSection={<IoLink />}
            >
              {linkLabel}
            </Button>
          )}
        </Card>
      ))}
    </SimpleGrid>
  );
}
