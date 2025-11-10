import { Component, computed, signal } from '@angular/core';

type PageOption = {
  id: string;
  label: string;
  selected: boolean;
};

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly options = signal<PageOption[]>([
    { id: 'page-1', label: 'Page 1', selected: false },
    { id: 'page-2', label: 'Page 2', selected: false },
    { id: 'page-3', label: 'Page 3', selected: false },
    { id: 'page-4', label: 'Page 4', selected: false }
  ]);

  protected readonly allSelected = computed(() =>
    this.options().every(option => option.selected)
  );

  protected readonly someSelected = computed(() =>
    this.options().some(option => option.selected)
  );

  toggleAll(checked: boolean): void {
    this.options.update(options =>
      options.map(option => ({
        ...option,
        selected: checked
      }))
    );
  }

  toggleOption(id: string, checked: boolean): void {
    this.options.update(options =>
      options.map(option =>
        option.id === id ? { ...option, selected: checked } : option
      )
    );
  }

  applySelection(): void {
    const selectedLabels = this.options()
      .filter(option => option.selected)
      .map(option => option.label);

    console.table({
      selected: selectedLabels,
      allSelected: this.allSelected(),
      someSelected: this.someSelected()
    });
  }
}
