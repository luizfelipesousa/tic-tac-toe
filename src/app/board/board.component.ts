import { CommonModule } from '@angular/common'
import { Component, OnInit } from '@angular/core'
import { SquareComponent } from '../square/square.component'

@Component({
  selector: 'app-board',
  standalone: true,
  imports: [CommonModule, SquareComponent],
  templateUrl: './board.component.html',
  styleUrl: './board.component.scss',
})
export class BoardComponent implements OnInit {
  squares?: any[]
  isNextPlayerX?: boolean
  winner?: string

  constructor() {}

  ngOnInit(): void {
    this.newGame()
  }

  get player() {
    return this.isNextPlayerX ? 'X' : 'O'
  }

  newGame() {
    this.isNextPlayerX = true
    this.winner = undefined
    this.squares = Array(9).fill(null)
  }

  makeMove(index: number) {
    if (!this.squares?.at(index)) {
      this.squares?.splice(index, 1, this.player)
      this.isNextPlayerX = !this.isNextPlayerX
    }

    this.winner = this.calculateWinner()
  }

  calculateWinner() {
    if (this.winner != undefined) {
      return this.winner
    }

    const winCombinations = this.getWinCombinations()
    let result = null

    for (let combination of winCombinations) {
      const position1 = this.squares?.at(combination[0])
      const position2 = this.squares?.at(combination[1])
      const position3 = this.squares?.at(combination[2])

      if (
        position1 == position2 &&
        position2 == position3 &&
        position3 == position1 &&
        result == null
      ) {
        result = position2
      }
    }

    return result
  }

  getWinCombinations() {
    return [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ]
  }
}
