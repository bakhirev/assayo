import React from 'react';

import { useTranslation } from 'ts/components/Translation';
import If from 'ts/components/Layout/If';

import style from '../index.module.scss';

interface StateCardBlockProps {
  title?: string;
  value?: number | string | null;
}

function StateCardBlock({
  title,
  value,
}: StateCardBlockProps): React.ReactElement | null {
  const { t } = useTranslation();
  if (!value && value !== 0) return null;
  return (
    <div className={style.components_state_card_block}>
      <div className={style.components_state_card_block_value}>
        {value}
      </div>
      <If value={title}>
        <div className={style.components_state_card_block_title}>
          {t(title)}
        </div>
      </If>
    </div>
  );
}

export default StateCardBlock;
