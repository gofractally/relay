import * as React from 'react';

declare module 'react' {
    interface ReactElement {
        $$typeof?: symbol | string;
    }
}
type SlotProps<Elem extends Element = HTMLElement, Props = React.HTMLAttributes<Elem>> = Props & {
    children?: React.ReactNode;
};
declare function createSlot<Elem extends Element = HTMLElement, Props = React.HTMLAttributes<Elem>>(ownerName: string): React.ForwardRefExoticComponent<React.PropsWithoutRef<SlotProps<Elem, Props>> & React.RefAttributes<Elem>>;
declare const Slot: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLElement> & {
    children?: React.ReactNode;
} & React.RefAttributes<HTMLElement>>;
type SlottableChildrenProps = {
    children: React.ReactNode;
};
type SlottableRenderFnProps = {
    child: React.ReactNode;
    children: (slottable: React.ReactNode) => React.ReactNode;
};
type SlottableProps = SlottableRenderFnProps | SlottableChildrenProps;
interface SlottableComponent extends React.FC<SlottableProps> {
    __radixId: symbol;
}
declare function createSlottable(ownerName: string): SlottableComponent;
declare const Slottable: SlottableComponent;

declare const index_d_Slot: typeof Slot;
type index_d_SlotProps<Elem extends Element = HTMLElement, Props = React.HTMLAttributes<Elem>> = SlotProps<Elem, Props>;
declare const index_d_Slottable: typeof Slottable;
declare const index_d_createSlot: typeof createSlot;
declare const index_d_createSlottable: typeof createSlottable;
declare namespace index_d {
  export { Slot as Root, index_d_Slot as Slot, index_d_Slottable as Slottable, index_d_createSlot as createSlot, index_d_createSlottable as createSlottable };
  export type { index_d_SlotProps as SlotProps };
}

export { index_d as Slot };
