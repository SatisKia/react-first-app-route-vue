<template>
  <div class="body">
    <NumberA ref="numberA" :calcNumberService="calcNumberService" />
    <NumberB ref="numberB" :calcNumberService="calcNumberService" />
    <NumberC :calcNumberService="calcNumberService" />
  </div>
</template>

<script>
import NumberA from '../components/NumberA.vue'
import NumberB from '../components/NumberB.vue'
import NumberC from '../components/NumberC.vue'
import CalcNumberService from '../plugins/CalcNumberService'
import {
  opTypeDiv,
  opTypeMul,
  opTypeSub,
  opTypeAdd,
  errorTypeDivideByZero,
  errorTypePositiveInfinity,
  errorTypeNegativeInfinity,
  errorTypeNotANumber
} from '../store/calc'

class MyCalcNumberService extends CalcNumberService {
  initWithComponent (componentA, componentB) {
    this.componentA = componentA
    this.componentB = componentB

    super.init()
  }

  init () {
    super.init()
  }

  setDispError (type) {
    if (type === errorTypeDivideByZero) {
      this.componentA.setDispStr('Divide by zero')
    } else if (type === errorTypePositiveInfinity) {
      this.componentA.setDispStr('Infinity')
    } else if (type === errorTypeNegativeInfinity) {
      this.componentA.setDispStr('-Infinity')
    } else if (type === errorTypeNotANumber) {
      this.componentA.setDispStr('NaN')
    }
  }

  setDispResult (value) {
    this.componentA.setDispStr(this.valueToString(value, 15))
  }

  setDispEntry (entry) {
    this.componentA.setDispStr(entry)
  }

  clearDispLog () {
    this.componentA.setDispLog('')
  }

  setDispLog (value, opType) {
    if (opType === opTypeDiv) {
      this.componentA.setDispLog(this.valueToString(value, 10) + ' ÷')
    }
    if (opType === opTypeMul) {
      this.componentA.setDispLog(this.valueToString(value, 10) + ' ×')
    }
    if (opType === opTypeSub) {
      this.componentA.setDispLog(this.valueToString(value, 10) + ' -')
    }
    if (opType === opTypeAdd) {
      this.componentA.setDispLog(this.valueToString(value, 10) + ' +')
    }
  }

  addDispLog (value) {
    this.componentA.setDispLog(this.componentA.dispLog + ' ' + this.valueToString(value, 10) + ' =')
  }

  setDispAnswer (value) {
    this.componentA.setDispAnswer(this.valueToString(value, 10))
  }

  setDispMemory (value) {
    this.componentA.setDispMemory(this.valueToString(value, 10))
  }

  memoryRecalled (flag) {
    this.componentA.setMrcButtonText(flag ? 'MC' : 'MR')
  }

  errorChanged (flag) {
    this.componentB.setErrorFlag(flag)
  }
}

export default {
  name: 'NumberView',
  components: {
    NumberA,
    NumberB,
    NumberC
  },
  data () {
    return {
      calcNumberService: {}
    }
  },
  mounted () {
    console.log('NumberView mounted')

    this.calcNumberService = new MyCalcNumberService(this.$store)
    this.calcNumberService.initWithComponent(this.$refs.numberA, this.$refs.numberB)
  },
  beforeDestroy () {
    console.log('NumberView beforeDestroy')
  }
}
</script>
