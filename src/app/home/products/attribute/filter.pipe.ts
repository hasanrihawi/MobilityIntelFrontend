import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterByPipe',
})
export class FilterByPipe implements PipeTransform {
  transform(value: any[], args: string): any {
    if (!args) return value;
    let filter = args.toLowerCase();
    return filter ? value.filter((user) => user.toLowerCase().indexOf(filter) !== -1) : value;
  }
}
