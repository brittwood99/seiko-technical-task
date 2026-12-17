import type { BarWrapMeasurement } from '../types';

//measures whether accessibility control groups wrap onto multiple rows and updates inert state for collapsed rows

export function measureBarWrap(
  inner: HTMLElement,
  groupsEl: HTMLElement,
  expanded: boolean,
): BarWrapMeasurement | null {
  const children = Array.from(groupsEl.children) as HTMLElement[];
  if (children.length === 0) return null;

  const innerStyle = window.getComputedStyle(inner);
  const padLeft = parseFloat(innerStyle.paddingLeft) || 0;
  const padRight = parseFloat(innerStyle.paddingRight) || 0;
  const availableInnerWidth = inner.clientWidth - padLeft - padRight;

  const groupsStyle = window.getComputedStyle(groupsEl);
  const colGap = parseFloat(groupsStyle.columnGap) || 12;

  const totalGroupsWidth =
    children.reduce((sum, child) => sum + child.offsetWidth, 0) +
    colGap * Math.max(0, children.length - 1);

  const wraps = totalGroupsWidth > availableInnerWidth + 1;
  const firstRowHeight = children[0].offsetHeight;

  const firstTop = children[0].offsetTop;
  for (const child of children) {
    child.inert = wraps && !expanded && child.offsetTop > firstTop + 4;
  }

  return { wraps, firstRowHeight };
}
