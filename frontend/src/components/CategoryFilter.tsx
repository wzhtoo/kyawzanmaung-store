import { Button } from '@mui/material';
import { siteConfig, type CategoryFilterValue } from '@kzm/shared';

export function CategoryFilter({
  value,
  onChange,
  label = 'Filter artworks',
}: {
  value: CategoryFilterValue;
  onChange: (category: CategoryFilterValue) => void;
  label?: string;
}) {
  return (
    <div className="category-filter" role="group" aria-label={label}>
      {siteConfig.categories.map((category) => (
        <Button
          key={category}
          variant={value === category ? 'contained' : 'outlined'}
          aria-pressed={value === category}
          onClick={() => onChange(category)}
        >
          {siteConfig.categoryLabels[category]}
        </Button>
      ))}
    </div>
  );
}
